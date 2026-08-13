const buckets = new Map<string, number[]>();
export function assertThoughtRateLimit(key: string, limit: number, windowMs: number) { const now = Date.now(); const recent = (buckets.get(key) ?? []).filter(time => now - time < windowMs); if (recent.length >= limit) throw new Error("RATE_LIMITED"); recent.push(now); buckets.set(key, recent); }
