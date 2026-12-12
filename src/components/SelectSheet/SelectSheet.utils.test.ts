import { describe, expect, it } from 'bun:test';
import type { SelectItem } from './SelectSheet.types';
import { buildSections } from './SelectSheet.utils';

const items: SelectItem[] = [
  { id: 'a', title: 'Redes', groupId: 'g1' },
  { id: 'b', title: 'Salud', groupId: 'g2', description: 'Territorio' },
  { id: 'c', title: 'Sin grupo' },
  { id: 'd', title: 'Grupo borrado', groupId: 'x' },
];
const groups = [
  { id: 'g2', title: 'Segundo' },
  { id: 'g1', title: 'Primero' },
];

describe('buildSections', () => {
  it('agrupa en el orden de los grupos y deja lo sin grupo al final', () => {
    expect(
      buildSections(items, groups, '').map((s) => [
        s.group?.id ?? null,
        s.items.map((i) => i.id),
      ]),
    ).toEqual([
      ['g2', ['b']],
      ['g1', ['a']],
      [null, ['c', 'd']],
    ]);
  });

  it('no devuelve secciones vacías', () => {
    expect(
      buildSections(items, groups, 'territorio').map((s) => s.group?.id),
    ).toEqual(['g2']);
    expect(buildSections(items, groups, 'zzz')).toEqual([]);
    expect(buildSections(items, [], '').map((s) => s.group)).toEqual([null]);
  });

  it('la búsqueda ignora mayúsculas y acentos', () => {
    const music: SelectItem[] = [
      { id: 'm', title: 'Música' },
      { id: 'n', title: 'Notas', tag: 'Mañana' },
    ];
    expect(buildSections(music, [], 'MUSICA')[0]?.items[0]?.id).toBe('m');
    expect(buildSections(music, [], 'musíca')[0]?.items[0]?.id).toBe('m');
    expect(buildSections(music, [], 'manana')[0]?.items[0]?.id).toBe('n');
    expect(buildSections(music, [], 'MAÑANA')[0]?.items[0]?.id).toBe('n');
  });
});
