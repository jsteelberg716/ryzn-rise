import type { VercelRequest, VercelResponse } from "@vercel/node";
import { randomInt } from "node:crypto";
import { Redis } from "@upstash/redis";

// Tag provisioning + assignment API for /tag-admin (internal).
// GET  ?key=...                     → list all tags with tap counts
// POST {key, action: "mint", count} → batch-generate provisioned codes
// POST {key, action: "assign", code, dest, label?, gym?, note?}
// POST {key, action: "retire", code}
// Gated by the same password as /api/stats.

const redis = Redis.fromEnv();

const ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ"; // Crockford base32

const mintCode = () =>
  Array.from({ length: 6 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");

// This repo is public, so there is no fallback: nobody gets in until it is set.
const authorized = (key: unknown) =>
  !!process.env.ANALYTICS_PASSWORD && key === process.env.ANALYTICS_PASSWORD;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "GET") {
    if (!authorized(req.query.key)) return res.status(401).json({ error: "unauthorized" });
    const codes = await redis.smembers("tags:all");
    if (codes.length === 0) return res.status(200).json({ tags: [] });
    const p = redis.pipeline();
    for (const c of codes) p.get(`tag:${c}`);
    for (const c of codes) p.get(`tap:code:${c}`);
    const rows = await p.exec();
    const tags = codes.map((code, i) => ({
      code,
      ...(rows[i] as object | null),
      taps: Number(rows[codes.length + i] ?? 0),
    }));
    tags.sort((a: { code: string }, b: { code: string }) => a.code.localeCompare(b.code));
    return res.status(200).json({ tags });
  }

  if (req.method !== "POST") return res.status(405).json({ error: "method" });
  const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body ?? {});
  if (!authorized(body.key)) return res.status(401).json({ error: "unauthorized" });

  if (body.action === "mint") {
    const count = Math.min(Math.max(Number(body.count) || 0, 1), 500);
    const codes: string[] = [];
    while (codes.length < count) {
      const batch = Array.from({ length: count - codes.length }, mintCode);
      const p = redis.pipeline();
      for (const c of batch) p.exists(`tag:${c}`);
      const exists = await p.exec();
      const fresh = batch.filter((c, i) => !Number(exists[i]) && !codes.includes(c));
      const w = redis.pipeline();
      for (const c of fresh) {
        w.set(`tag:${c}`, { status: "provisioned", createdAt: new Date().toISOString() });
        w.sadd("tags:all", c);
      }
      await w.exec();
      codes.push(...fresh);
    }
    return res.status(200).json({ codes });
  }

  if (body.action === "assign" || body.action === "retire") {
    const code = String(body.code ?? "").toUpperCase();
    const existing = await redis.get<Record<string, unknown>>(`tag:${code}`);
    if (!existing) return res.status(404).json({ error: "unknown code" });

    if (body.action === "retire") {
      await redis.set(`tag:${code}`, { ...existing, status: "retired" });
      return res.status(200).json({ ok: true });
    }

    const dest = String(body.dest ?? "");
    if (!dest.startsWith("/")) return res.status(400).json({ error: "dest must be a site path" });
    await redis.set(`tag:${code}`, {
      ...existing,
      status: "installed",
      dest,
      label: String(body.label ?? ""),
      gym: String(body.gym ?? ""),
      note: String(body.note ?? ""),
      assignedAt: new Date().toISOString(),
    });
    return res.status(200).json({ ok: true });
  }

  return res.status(400).json({ error: "unknown action" });
}
