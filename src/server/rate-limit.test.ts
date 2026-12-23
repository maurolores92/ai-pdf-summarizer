import { describe, expect, it } from 'vitest';
import { createRateLimiter, getVisitorKey, tooManyRequests } from './rate-limit';

describe('createRateLimiter', () => {
  it('blocks a visitor over the limit and says how long to wait', () => {
    const check = createRateLimiter({ limit: 2, windowMs: 60_000 });

    expect(check('a', 0)).toBe(0);
    expect(check('a', 10_000)).toBe(0);
    expect(check('a', 20_000)).toBe(40);
  });

  it('counts each visitor separately', () => {
    const check = createRateLimiter({ limit: 1, windowMs: 60_000 });

    expect(check('a', 0)).toBe(0);
    expect(check('b', 0)).toBe(0);
  });

  it('allows requests again once the window passes', () => {
    const check = createRateLimiter({ limit: 1, windowMs: 60_000 });

    check('a', 0);
    expect(check('a', 59_999)).toBe(1);
    expect(check('a', 60_000)).toBe(0);
  });
});

describe('getVisitorKey', () => {
  it('uses the first forwarded address', () => {
    const headers = { 'x-forwarded-for': '203.0.113.7, 10.0.0.1' };
    expect(getVisitorKey(new Request('http://localhost', { headers }))).toBe(
      '203.0.113.7',
    );
  });
});

describe('tooManyRequests', () => {
  it('returns a readable message and the wait time', async () => {
    const response = tooManyRequests(90);

    expect(response.status).toBe(429);
    expect(response.headers.get('Retry-After')).toBe('90');
    expect(await response.text()).toContain('2 minutos');
  });
});
