import { describe, expect, test } from 'bun:test';
import { keyboardHeight, scrollToReveal } from './useSheetKeyboard.utils';

const viewport = (height: number, scale = 1) => ({ height, scale });

describe('keyboardHeight', () => {
  test('con teclado, es lo que le falta al alto visible', () => {
    expect(keyboardHeight(874, viewport(484))).toBe(390);
  });

  test('un cambio chico del alto no es un teclado', () => {
    expect(keyboardHeight(874, viewport(800))).toBe(0);
  });

  test('un zoom no es un teclado', () => {
    expect(keyboardHeight(874, viewport(437, 2))).toBe(0);
  });
});

describe('scrollToReveal', () => {
  const view = { top: 100, bottom: 400 };

  test('si ya se ve, no mueve nada', () => {
    expect(scrollToReveal({ top: 200, bottom: 250 }, view, 8)).toBe(0);
  });

  test('si queda abajo, baja lo justo', () => {
    expect(scrollToReveal({ top: 390, bottom: 440 }, view, 8)).toBe(48);
  });

  test('si queda arriba, sube lo justo', () => {
    expect(scrollToReveal({ top: 60, bottom: 110 }, view, 8)).toBe(-48);
  });

  test('si no cabe entero, deja a la vista su comienzo', () => {
    expect(scrollToReveal({ top: 150, bottom: 700 }, view, 8)).toBe(42);
  });
});
