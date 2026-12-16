// Fila que dice qué hay elegido y, al tocarla, llama a `onClick`: quien la usa decide qué
// abre (un SelectSheet, una hoja propia, un menú). SelectRow es esta fila con SelectSheet.
import ChevronRightIcon from 'lucide-solid/icons/chevron-right';
import FieldRow from '../FieldRow/FieldRow';
import styles from './ChoiceRow.module.css';
import type { ChoiceRowProps } from './ChoiceRow.types';

export default function ChoiceRow(props: ChoiceRowProps) {
  return (
    <FieldRow
      label={props.label}
      icon={props.icon}
      as="button"
      popup={props.popup ?? 'dialog'}
      class={props.class}
      error={props.error}
      hint={props.hint}
      valueText={props.valueText}
      onClick={() => props.onClick()}
    >
      <span
        data-part="choice-row-value"
        data-empty={props.empty ? '' : undefined}
        class={styles.value}
      >
        {props.leading}
        <span class={styles.text}>{props.value}</span>
      </span>
      <ChevronRightIcon class={styles.chevron} aria-hidden="true" />
    </FieldRow>
  );
}
