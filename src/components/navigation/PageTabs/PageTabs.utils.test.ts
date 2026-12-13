import { expect, test } from 'bun:test';
import { isPlainClick, keyTarget, scrollToShow } from './PageTabs.utils';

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

const click = {
  defaultPrevented: false,
  button: 0,
  metaKey: false,
  ctrlKey: false,
  shiftKey: false,
  altKey: false,
};

test('isPlainClick toma el clic simple y deja al navegador el resto', () => {
  expect(isPlainClick(click)).toBe(true);
  expect(isPlainClick({ ...click, metaKey: true })).toBe(false);
  expect(isPlainClick({ ...click, button: 1 })).toBe(false);
});

test('scrollToShow mueve lo menos posible', () => {
  const list = { scrollLeft: 100, clientWidth: 300 };
  expect(scrollToShow({ offsetLeft: 120, offsetWidth: 80 }, list)).toBe(100);
  expect(scrollToShow({ offsetLeft: 40, offsetWidth: 80 }, list)).toBe(40);
  expect(scrollToShow({ offsetLeft: 380, offsetWidth: 80 }, list)).toBe(160);
});

test('scrollToShow deja el margen pedido a cada lado', () => {
  const list = { scrollLeft: 100, clientWidth: 300 };
  expect(scrollToShow({ offsetLeft: 380, offsetWidth: 80 }, list, 30)).toBe(
    190,
  );
  expect(scrollToShow({ offsetLeft: 10, offsetWidth: 80 }, list, 30)).toBe(0);
});
