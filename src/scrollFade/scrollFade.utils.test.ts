import { expect, test } from 'bun:test';
import { hiddenSides } from './scrollFade.utils';

const at = (scrollLeft: number, scrollWidth = 300) =>
  hiddenSides({ scrollLeft, clientWidth: 100, scrollWidth });

test('sin desborde no hay difuminado', () => {
  expect(at(0, 100)).toEqual({ start: false, end: false });
});

test('al principio solo queda contenido al final', () => {
  expect(at(0)).toEqual({ start: false, end: true });
});

test('en medio queda de los dos lados', () => {
  expect(at(100)).toEqual({ start: true, end: true });
});

test('al final solo queda al principio, aun con decimales', () => {
  expect(at(199.5)).toEqual({ start: true, end: false });
});
