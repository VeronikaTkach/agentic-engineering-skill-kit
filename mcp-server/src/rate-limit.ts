import type { NextFunction, Request, Response } from "express";

interface IBucket {
  count: number;
  windowStartedAt: number;
}

const WINDOW_MS = 60_000;
const PRUNE_THRESHOLD = 10_000;

export function createRateLimiter(requestsPerMinute: number) {
  const buckets = new Map<string, IBucket>();

  return function rateLimit(req: Request, res: Response, next: NextFunction): void {
    const now = Date.now();
    if (buckets.size >= PRUNE_THRESHOLD) {
      for (const [key, bucket] of buckets) {
        if (now - bucket.windowStartedAt >= WINDOW_MS) buckets.delete(key);
      }
    }

    const key = req.ip ?? "unknown";
    const bucket = buckets.get(key);
    if (!bucket || now - bucket.windowStartedAt >= WINDOW_MS) {
      buckets.set(key, { count: 1, windowStartedAt: now });
      next();
      return;
    }

    if (bucket.count >= requestsPerMinute) {
      res.status(429).json({ error: "Too many requests. Please slow down." });
      return;
    }

    bucket.count += 1;
    next();
  };
}
