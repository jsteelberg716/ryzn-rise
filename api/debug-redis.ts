import type { VercelRequest, VercelResponse } from "@vercel/node";
import { Redis } from "@upstash/redis";

// TEMPORARY diagnostic — reports Redis env presence (no secret values) and
// whether a PING succeeds. Remove once tag system is confirmed working.

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.query.key !== (process.env.ANALYTICS_PASSWORD || "ryzn")) {
    return res.status(401).json({ error: "unauthorized" });
  }
  const url = process.env.UPSTASH_REDIS_REST_URL ?? "";
  const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? "";
  const out: Record<string, unknown> = {
    hasUrl: !!url,
    hasToken: !!token,
    urlHost: url ? new URL(url).host.split(".").slice(-3).join(".") : null,
    kvVars: Object.keys(process.env).filter((k) => /UPSTASH|REDIS|^KV_/.test(k)),
  };
  try {
    const redis = Redis.fromEnv();
    out.ping = await redis.ping();
  } catch (e) {
    out.pingError = e instanceof Error ? e.message : String(e);
  }
  return res.status(200).json(out);
}
