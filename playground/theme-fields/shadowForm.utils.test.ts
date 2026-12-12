import { describe, expect, test } from 'bun:test';
import {
  alphaOf,
  composeShadow,
  parseShadow,
  withAlpha,
} from './shadowForm.utils';

describe('sombra como formulario', () => {
  test('ida y vuelta, sin tocar nada', () => {
    for (const css of [
      '0 0.5rem 2rem rgb(0 0 0 / 40%)',
      '0 -10px 40px rgb(0 0 0 / 45%)',
      '0 1px 2px 1px var(--line)',
      '0 1px 2px rgb(0 0 0 / 10%), 0 4px 8px rgb(0 0 0 / 20%)',
    ])
      expect(composeShadow(parseShadow(css))).toBe(css);
  });

  test('varias juntas van como texto', () => {
    const two = '0 1px 2px rgb(0 0 0 / 10%), 0 4px 8px rgb(0 0 0 / 20%)';
    expect(parseShadow(two).fn).toBe('text');
  });

  test('la opacidad del color se cambia sola', () => {
    expect(alphaOf('rgb(0 0 0 / 22%)')).toBe('22');
    expect(withAlpha('rgb(0 0 0 / 22%)', '40')).toBe('rgb(0 0 0 / 40%)');
    expect(alphaOf('var(--line)')).toBeUndefined();
  });
});
