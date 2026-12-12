import { describe, expect, it } from 'bun:test';
import { middleOf, shownValue, valueText } from './SliderRow.utils';

describe('middleOf', () => {
  it('cae en el medio, alineado al paso', () => {
    expect(middleOf(0, 10, 1)).toBe(5);
    expect(middleOf(-3, 3, 1)).toBe(0);
    expect(middleOf(0, 10, 4)).toBe(4);
  });
});

describe('shownValue', () => {
  it('muestra el valor si lo hay y el medio si no', () => {
    expect(shownValue(7, 0, 10, 1)).toBe(7);
    expect(shownValue(undefined, 0, 10, 1)).toBe(5);
  });
});

describe('valueText', () => {
  it('sin valor es un guion largo', () => {
    expect(valueText(undefined)).toBe('—');
    expect(valueText(undefined, (n) => `${n} u`)).toBe('—');
  });

  it('usa el formato o el número', () => {
    expect(valueText(3)).toBe('3');
    expect(valueText(3, (n) => `Nivel ${n}`)).toBe('Nivel 3');
  });
});
