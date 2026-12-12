import { expect, test } from 'bun:test';
import { direction } from './TabContent.utils';

const order = ['a', 'b', 'c'];

test('a la derecha avanza y a la izquierda vuelve', () => {
  expect(direction(order, 'a', 'c')).toBe('forward');
  expect(direction(order, 'c', 'b')).toBe('back');
});
