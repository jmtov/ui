// Fila de un formulario: muestra lo elegido y, al tocarla, abre SelectSheet (ChoiceRow con la hoja de la lib).
import { Dynamic } from 'solid-js/web';
import ChoiceRow from '../ChoiceRow/ChoiceRow';
import { useSelectRow } from './SelectRow.hooks';
import styles from './SelectRow.module.css';
import type { SelectRowProps } from './SelectRow.types';
import { pickedItems, summarizeSelection } from './SelectRow.utils';

export default function SelectRow(props: SelectRowProps) {
  const row = useSelectRow(props);
  const picked = () => pickedItems(props.items, props.value);
  const empty = () => picked().length === 0;

  const leading = () => {
    const item = picked()[0];
    if (!props.showLeading || picked().length !== 1 || !item) return undefined;
    if (item.leading) return item.leading();
    return item.icon ? (
      <Dynamic component={item.icon} class={styles.leading} />
    ) : undefined;
  };

  return (
    <ChoiceRow
      label={props.label}
      icon={props.icon}
      class={props.class}
      error={props.error}
      hint={props.hint}
      valueText={props.valueText}
      empty={empty()}
      leading={leading()}
      value={summarizeSelection(
        props.items,
        props.value,
        props.maxShown ?? 2,
        props.placeholder,
      )}
      onClick={row.open}
    />
  );
}
