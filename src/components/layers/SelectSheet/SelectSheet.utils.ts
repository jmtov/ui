import type { SelectGroup, SelectItem } from './SelectSheet.types';

export interface SelectSection {
  /** `null` es la sección de lo que no tiene grupo. */
  group: SelectGroup | null;
  items: SelectItem[];
}

/** El texto sin acentos y en minúsculas: para comparar sin distinguirlos. */
export function foldText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLocaleLowerCase('es');
}

/** ¿El texto lleva todas las palabras de la búsqueda? Vacía, lo acepta todo. */
export function matchesQuery(text: string, query: string): boolean {
  const folded = foldText(text);
  return foldText(query)
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => folded.includes(word));
}

/**
 * Los elementos que coinciden con la búsqueda, repartidos por grupo en el orden
 * de `groups`; lo que no tiene grupo (o cuyo grupo no existe) va al final. Sin
 * secciones vacías.
 */
export function buildSections(
  items: SelectItem[],
  groups: SelectGroup[],
  query: string,
): SelectSection[] {
  const matching = items.filter((item) =>
    matchesQuery(
      `${item.title} ${item.description ?? ''} ${item.tag ?? ''}`,
      query,
    ),
  );
  const known = new Set(groups.map((group) => group.id));
  const sections: SelectSection[] = groups.map((group) => ({
    group,
    items: matching.filter((item) => item.groupId === group.id),
  }));
  sections.push({
    group: null,
    items: matching.filter((item) => !item.groupId || !known.has(item.groupId)),
  });
  return sections.filter((section) => section.items.length > 0);
}
