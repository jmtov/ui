import { describe, expect, it } from 'bun:test';
import type { SelectItem } from '../../layers/SelectSheet/SelectSheet.types';
import { summarizeSelection } from './SelectRow.utils';

const items: SelectItem[] = [
  { id: 'a', title: 'Redes' },
  { id: 'b', title: 'Salud' },
  { id: 'c', title: 'Cuidados' },
];

describe('summarizeSelection', () => {
  it('resume vacío con el placeholder', () => {
    expect(summarizeSelection(items, [], 2, 'Ninguna')).toBe('Ninguna');
  });

  it('resume con los primeros títulos y +N', () => {
    expect(summarizeSelection(items, ['a', 'b', 'c'], 2, 'Ninguna')).toBe(
      'Redes, Salud +1',
    );
    expect(summarizeSelection(items, ['a'], 2, 'Ninguna')).toBe('Redes');
  });

  it('resume ignora ids que no existen', () => {
    expect(summarizeSelection(items, ['zzz'], 2, 'Ninguna')).toBe('Ninguna');
    expect(summarizeSelection(items, ['zzz', 'b'], 2, 'Ninguna')).toBe('Salud');
  });
});
