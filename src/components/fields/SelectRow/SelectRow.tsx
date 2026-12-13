// Fila de un formulario: muestra lo elegido y, al tocarla, abre SelectSheet.
import ChevronRightIcon from 'lucide-solid/icons/chevron-right';
import { Dynamic } from 'solid-js/web';
import FieldRow from '../FieldRow/FieldRow';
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
    <FieldRow
      label={props.label}
      icon={props.icon}
      as="button"
      popup="dialog"
      class={props.class}
      error={props.error}
      hint={props.hint}
      valueText={props.valueText}
      onClick={row.open}
    >
      <span
        data-part="select-row-value"
        data-empty={empty() ? '' : undefined}
        class={styles.value}
      >
        {leading()}
        <span class={styles.text}>
          {summarizeSelection(
            props.items,
            props.value,
            props.maxShown ?? 2,
            props.placeholder,
          )}
        </span>
      </span>
      <ChevronRightIcon class={styles.chevron} aria-hidden="true" />
    </FieldRow>
  );
}
