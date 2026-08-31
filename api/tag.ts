import type { VercelRequest, VercelResponse } from "@vercel/node";
import { Redis } from "@upstash/redis";

// /t/{code} resolver — physical NFC tags encode only a short code; this
// looks up its assigned destination, logs the tap, and 302s. Unassigned
// codes land on the friendly setup page. Reached via the vercel.json
// rewrite of /t/:code (must stay ABOVE the SPA catch-all).

const redis = Redis.fromEnv();

interface TagRecord {
  status: "provisioned" | "installed" | "retired";
  dest?: string; // site-relative path, e.g. /exercises?x=bb-bench-press
  label?: string;
  gym?: string;
  note?: string;
  createdAt?: string;
  assignedAt?: string;
}

/** Crockford base32 normalization: case-insensitive, I/L read as 1, O as 0. */
const normalizeCode = (raw: string) =>
  raw
    .toUpperCase()
    .replace(/[IL]/g, "1")
    .replace(/O/g, "0")
    .replace(/[^0-9A-Z]/g, "")
    .slice(0, 12);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Cache-Control", "no-store");
  const code = normalizeCode(String(req.query.code ?? ""));
  if (!code) return res.redirect(302, "/exercises");

  let tag: TagRecord | null = null;
  try {
    tag = await redis.get<TagRecord>(`tag:${code}`);
  } catch {
    // Redis down — still get the visitor somewhere useful.
  }

  // First-party tap logging (the 302 bypasses the SPA's analytics beacon).
  try {
    const day = new Date().toISOString().slice(0, 10);
    const p = redis.pipeline();
    p.incr("tap:total");
    p.incr(`tap:code:${code}`);
    p.incr(`tap:day:${day}`);
    p.expire(`tap:day:${day}`, 60 * 60 * 24 * 90);
    await p.exec();
  } catch {
    // Logging must never block the visitor.
  }

  if (tag && tag.status === "installed" && tag.dest && tag.dest.startsWith("/")) {
    const url = new URL(tag.dest, "https://placeholder.local");
    if (tag.gym) url.searchParams.set("g", tag.gym);
    url.searchParams.set("t", code);
    return res.redirect(302, url.pathname + url.search);
  }

  return res.redirect(302, `/tag-setup?code=${code}`);
}
