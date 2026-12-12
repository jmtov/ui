import { expect, test } from 'bun:test';
import { keyTarget } from './PageTabs.utils';

test('flechas, inicio y fin', () => {
  expect(keyTarget('ArrowRight', 0, 3)).toBe(1);
  expect(keyTarget('ArrowLeft', 2, 3)).toBe(1);
  expect(keyTarget('Home', 2, 3)).toBe(0);
  expect(keyTarget('End', 0, 3)).toBe(2);
});

test('en los bordes y con otras teclas no se mueve', () => {
  expect(keyTarget('ArrowLeft', 0, 3)).toBeUndefined();
  expect(keyTarget('ArrowRight', 2, 3)).toBeUndefined();
  expect(keyTarget('Enter', 1, 3)).toBeUndefined();
});
