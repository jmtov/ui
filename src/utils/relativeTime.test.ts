import { describe, expect, test } from 'bun:test';
import { relativeTime } from './relativeTime';

const NOW = 1_000_000_000;
const ago = (seconds: number) => relativeTime(NOW - seconds * 1000, NOW);

describe('relativeTime', () => {
  test('menos de 5 s es "recién"', () => {
    expect(ago(0)).toBe('recién');
    expect(ago(4)).toBe('recién');
  });

  test('segundos, minutos, horas y días', () => {
    expect(ago(5)).toBe('hace 5 s');
    expect(ago(59)).toBe('hace 59 s');
    expect(ago(60)).toBe('hace 1 min');
    expect(ago(3599)).toBe('hace 59 min');
    expect(ago(3600)).toBe('hace 1 h');
    expect(ago(86_399)).toBe('hace 23 h');
    expect(ago(86_400)).toBe('hace 1 d');
    expect(ago(3 * 86_400)).toBe('hace 3 d');
  });
});
