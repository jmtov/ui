import type { SelectItem } from '../../layers/SelectSheet/SelectSheet.types';

/** Los elementos elegidos, en el orden de la elección. Los ids que ya no están en la lista no cuentan. */
export function pickedItems(
  items: SelectItem[],
  selected: string[],
): SelectItem[] {
  return selected
    .map((id) => items.find((item) => item.id === id))
    .filter((item): item is SelectItem => item !== undefined);
}

/** Lo elegido, para la fila: los primeros `maxShown` títulos y «+N» por el resto; `placeholder` si no hay nada. */
export function summarizeSelection(
  items: SelectItem[],
  selected: string[],
  maxShown: number,
  placeholder: string,
): string {
  const titles = pickedItems(items, selected).map((item) => item.title);
  if (titles.length === 0) return placeholder;
  const shown = titles.slice(0, maxShown).join(', ');
  const rest = titles.length - maxShown;
  return rest > 0 ? `${shown} +${rest}` : shown;
}
