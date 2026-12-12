import { describe, expect, test } from 'bun:test';
import { composeCalc, describeCalc, parseCalc } from './calcForm.utils';

describe('cuenta como formulario', () => {
  test('ida y vuelta, sin tocar nada', () => {
    for (const css of [
      'calc(var(--font-size-sm) * var(--control-ratio))',
      'calc(0.25rem * var(--space-scale))',
      'var(--font-size-base)',
      'max(1rem, env(safe-area-inset-left, 0px))',
    ])
      expect(composeCalc(parseCalc(css))).toBe(css);
  });

  test('describe el producto', () => {
    const css = 'calc(var(--font-size-md) * var(--control-ratio))';
    expect(describeCalc(parseCalc(css))).toBe(
      '--font-size-md × --control-ratio',
    );
  });
});
