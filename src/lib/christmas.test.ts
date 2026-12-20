import { expect, it, vi } from 'vitest';
import { isChristmas, observeChristmas } from './christmas';

it('uses inclusive Dec 20–28 in China every year', () => {
  for (const year of [2026, 2027]) {
    const start = Date.UTC(year, 11, 19, 16), end = Date.UTC(year, 11, 28, 16);
    expect([start - 1, start, end - 1, end, Date.UTC(year, 10, 24)].map(isChristmas))
      .toEqual([false, true, true, false, false]);
  }
});
it('updates a live tab and catches up on resume without another timer', () => {
  vi.useFakeTimers();
  vi.setSystemTime(Date.UTC(2026, 11, 19, 15, 59, 59));
  const states: boolean[] = [];
  const stop = observeChristmas(v => states.push(v));
  try {
    vi.advanceTimersByTime(1000);
    vi.setSystemTime(Date.UTC(2026, 11, 28, 16));
    document.dispatchEvent(new Event('visibilitychange'));
    window.dispatchEvent(new Event('pageshow'));
    expect(states).toEqual([false, true, false]);
    expect(vi.getTimerCount()).toBe(1);
  } finally { stop(); vi.useRealTimers(); }
});
