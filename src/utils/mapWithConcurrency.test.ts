import { describe, expect, test } from 'bun:test';
import { mapWithConcurrency } from './mapWithConcurrency';

const tick = () => new Promise<void>((resolve) => setTimeout(resolve, 1));

describe('mapWithConcurrency', () => {
  test('devuelve los resultados en el orden de entrada', async () => {
    const out = await mapWithConcurrency([30, 1, 10], 2, async (n) => {
      await new Promise((resolve) => setTimeout(resolve, n));
      return n * 2;
    });
    expect(out).toEqual([60, 2, 20]);
  });

  test('nunca corre más de `limit` a la vez', async () => {
    let running = 0;
    let peak = 0;
    await mapWithConcurrency([1, 2, 3, 4, 5, 6, 7], 3, async () => {
      running++;
      peak = Math.max(peak, running);
      await tick();
      running--;
    });
    expect(peak).toBe(3);
  });

  test('sin elementos, devuelve una lista vacía', async () => {
    expect(await mapWithConcurrency([], 4, async (n: number) => n)).toEqual([]);
  });
});
