import { describe, expect, test } from 'bun:test';
import { composeColor, describeColor, parseColor } from './colorForm.utils';

describe('color como formulario', () => {
  test('ida y vuelta, sin tocar nada', () => {
    for (const css of [
      'color-mix(in srgb, var(--fg) 62%, var(--bg))',
      'color-mix(in srgb, var(--fg), transparent 95%)',
      'var(--line)',
      'rgb(0 0 0 / 45%)',
    ])
      expect(composeColor(parseColor(css))).toBe(css);
  });

  test('describe lo configurado, completando el resto', () => {
    const say = (css: string) => describeColor(parseColor(css));
    expect(say('color-mix(in srgb, var(--fg) 62%, var(--bg))')).toBe(
      '62 % --fg + 38 % --bg',
    );
    expect(say('color-mix(in srgb, var(--fg), transparent 95%)')).toBe(
      '5 % --fg + 95 % transparent',
    );
    expect(say('var(--line)')).toBe('--line');
  });
});
