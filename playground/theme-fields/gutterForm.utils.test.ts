import { describe, expect, test } from 'bun:test';
import { composeGutter, parseGutter } from './gutterForm.utils';

describe('margen lateral como formulario', () => {
  test('ida y vuelta, con y sin zona segura', () => {
    for (const css of [
      '1rem',
      'var(--space-4)',
      'max(1rem, env(safe-area-inset-left, 0px)) max(1rem, env(safe-area-inset-right, 0px))',
    ]) {
      const form = parseGutter(css);
      expect(form && composeGutter(form)).toBe(css);
    }
  });

  test('lee el del tema, partido en líneas', () => {
    expect(
      parseGutter(`max(1rem, env(safe-area-inset-left, 0px))
        max(1rem, env(safe-area-inset-right, 0px))`),
    ).toEqual({ amount: '1rem', safe: true });
  });

  test('con otra forma, no adivina', () => {
    expect(parseGutter('1rem 2rem')).toBeNull();
  });
});
