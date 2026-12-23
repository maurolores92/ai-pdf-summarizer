type RateLimit = { limit: number; windowMs: number };

/**
 * Sliding-window limiter kept in memory. Each server instance counts on its own, so it
 * curbs casual abuse without a database but is not a strict quota.
 */
export function createRateLimiter({ limit, windowMs }: RateLimit) {
  const hits = new Map<string, number[]>();

  /** Records a request and returns the seconds to wait, or 0 when it is allowed. */
  return function check(key: string, now = Date.now()): number {
    const isRecent = (time: number) => now - time < windowMs;

    for (const [visitor, times] of hits) {
      if (!times.some(isRecent)) hits.delete(visitor);
    }

    const recent = (hits.get(key) ?? []).filter(isRecent);
    if (recent.length >= limit) {
      return Math.ceil((recent[0] + windowMs - now) / 1000);
    }

    hits.set(key, [...recent, now]);
    return 0;
  };
}

/** Vercel overwrites this header, so visitors cannot forge it there. */
export function getVisitorKey(request: Request): string {
  return request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
}

export function tooManyRequests(retryAfter: number): Response {
  const minutes = Math.ceil(retryAfter / 60);
  const wait = minutes === 1 ? '1 minuto' : `${minutes} minutos`;

  return new Response(
    `Llegaste al límite de uso de esta demo. Vuelve a probar en ${wait}.`,
    {
      status: 429,
      headers: { 'Retry-After': String(retryAfter) },
    },
  );
}
