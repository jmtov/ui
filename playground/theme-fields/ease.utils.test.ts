import { describe, expect, test } from 'bun:test';
import { composeEase, easePath, parseEase } from './ease.utils';

describe('curvas', () => {
  test('ida y vuelta', () => {
    const css = 'cubic-bezier(0.32, 0.72, 0, 1)';
    const points = parseEase(css);
    expect(points && composeEase(points)).toBe(css);
  });

  test('las palabras de CSS tienen sus números', () => {
    expect(parseEase('ease')).toEqual([0.25, 0.1, 0.25, 1]);
    expect(parseEase('steps(4)')).toBeNull();
  });

  test('el trazo va de abajo a la izquierda a arriba a la derecha', () => {
    expect(easePath([0, 0, 1, 1])).toBe('M 0 100 C 0 100, 100 0, 100 0');
  });
});
