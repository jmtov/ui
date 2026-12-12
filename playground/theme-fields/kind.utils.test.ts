import { expect, test } from 'bun:test';
import { kindOf } from './kind.utils';

test('reconoce la clase', () => {
  expect(kindOf('--radius-action', '2rem')).toBe('length');
  expect(kindOf('--surface-hover', '')).toBe('color');
  expect(kindOf('--surface-opacity', '80%')).toBe('number');
  expect(kindOf('--menu-duration', '350ms')).toBe('time');
  expect(kindOf('--switch-knob', '')).toBe('color');
});
