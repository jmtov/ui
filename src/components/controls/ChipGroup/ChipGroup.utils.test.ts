import { describe, expect, it } from 'bun:test';
import { toggleId } from './ChipGroup.utils';

describe('toggleId', () => {
  it('agrega el id que no estaba', () => {
    expect(toggleId(['a'], 'b')).toEqual(['a', 'b']);
  });

  it('quita el id que ya estaba', () => {
    expect(toggleId(['a', 'b'], 'a')).toEqual(['b']);
  });

  it('no muta la lista de entrada', () => {
    const ids = ['a'];
    toggleId(ids, 'b');
    expect(ids).toEqual(['a']);
  });
});
