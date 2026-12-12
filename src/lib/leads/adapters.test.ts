import { describe, expect, it } from 'vitest';
import { hashIp, memoryRateLimit } from './adapters';

describe('memoryRateLimit', () => {
  it('allows 5 submissions per IP in 10 minutes, then blocks', () => {
    const ip = `test-${Math.random()}`;
    const t = 1_000_000;
    for (let i = 0; i < 5; i++) expect(memoryRateLimit(ip, t + i)).toBe(true);
    expect(memoryRateLimit(ip, t + 10)).toBe(false);
  });

  it('allows again once the window has passed', () => {
    const ip = `test-${Math.random()}`;
    const t = 2_000_000;
    for (let i = 0; i < 5; i++) memoryRateLimit(ip, t);
    expect(memoryRateLimit(ip, t + 10 * 60 * 1000 + 1)).toBe(true);
  });

  it('tracks IPs separately', () => {
    const a = `a-${Math.random()}`;
    const b = `b-${Math.random()}`;
    for (let i = 0; i < 5; i++) memoryRateLimit(a, 3_000_000);
    expect(memoryRateLimit(a, 3_000_001)).toBe(false);
    expect(memoryRateLimit(b, 3_000_001)).toBe(true);
  });
});

describe('hashIp', () => {
  it('is stable and does not contain the IP', () => {
    expect(hashIp('41.210.1.1')).toBe(hashIp('41.210.1.1'));
    expect(hashIp('41.210.1.1')).not.toContain('41.210');
    expect(hashIp('41.210.1.1')).not.toBe(hashIp('41.210.1.2'));
  });
});
