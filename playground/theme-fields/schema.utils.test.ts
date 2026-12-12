import { describe, expect, test } from 'bun:test';
import { SECTIONS } from '../../src/theme/tokens';
import { render } from '../../src/theme/values.utils';
import { editable, usageText } from './schema.utils';

describe('editable', () => {
  // ida y vuelta: sin cambiar el número, sale el mismo CSS
  test('rearma lo declarado', () => {
    for (const section of SECTIONS)
      for (const token of Object.values(section.tokens)) {
        const css = render(token.value);
        const field = editable(token.value, css);
        if (field) expect(field.build(field.amount)).toBe(css);
      }
  });

  test('un cero sigue en la unidad declarada', () => {
    const radius = { kind: 'amount', amount: 2, unit: 'rem' } as const;
    expect(editable(radius, '0px')?.unit).toBe('rem');
    expect(editable(radius, '4px')?.unit).toBe('px');
  });

  test('si el tema le dio otra forma, no adivina', () => {
    const line = { kind: 'fade', color: '--fg', percent: 5 } as const;
    expect(editable(line, 'red')).toBeNull();
  });
});

test('usageText solo cuenta', () => {
  expect(usageText(undefined)).toBe('Sin uso');
  expect(usageText(['A'])).toBe('1 uso');
  expect(usageText(['A', 'B', 'C'])).toBe('3 usos');
});
