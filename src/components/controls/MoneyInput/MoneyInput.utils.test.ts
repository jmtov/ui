import { describe, expect, it } from 'bun:test';
import { caretAfter, groupDigits } from './MoneyInput.utils';

describe('groupDigits', () => {
  it('agrupa de a tres', () => {
    expect(groupDigits('80000')).toBe('80.000');
    expect(groupDigits('1234567')).toBe('1.234.567');
    expect(groupDigits('800')).toBe('800');
  });

  it('quita lo que no es cifra y los ceros de adelante', () => {
    expect(groupDigits('$ 080.000 pesos')).toBe('80.000');
    expect(groupDigits('abc')).toBe('');
    expect(groupDigits('0')).toBe('0');
  });

  it('acepta otro separador', () => {
    expect(groupDigits('80000', ',')).toBe('80,000');
  });
});

describe('caretAfter', () => {
  it('cuenta cifras, no separadores', () => {
    expect(caretAfter('80.000', 3)).toBe(4);
    expect(caretAfter('80.000', 0)).toBe(0);
    expect(caretAfter('80.000', 9)).toBe(6);
  });
});
