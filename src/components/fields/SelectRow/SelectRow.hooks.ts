import { useOverlay } from '../../../overlay/useOverlay';
import SelectSheet from '../../layers/SelectSheet/SelectSheet';
import type { SelectRowProps } from './SelectRow.types';

/** Abre la hoja de selección con lo de la fila y aplica lo que resuelva. */
export function useSelectRow(props: SelectRowProps) {
  const overlay = useOverlay();

  async function open() {
    const result = await overlay.sheet(SelectSheet, {
      ...props.sheet,
      title: props.sheet?.title ?? props.label,
      items: props.items,
      groups: props.groups,
      selection: props.selection,
      selected: props.value,
      onChange: props.onChange,
    });
    // Sin resultado, se cerró sin elegir: no pasa nada.
    if (result) props.onChange(result);
  }

  return { open: () => void open() };
}
