// Fila con un texto de varias líneas. Alto según el contenido; la etiqueta va
// alineada con la primera línea. El marcado y el CSS del control están en TextArea.
import { splitProps } from 'solid-js';
import TextArea from '../../controls/TextArea/TextArea';
import FieldRow from '../FieldRow/FieldRow';
import styles from './TextAreaRow.module.css';
import type { TextAreaRowProps } from './TextAreaRow.types';

export default function TextAreaRow(props: TextAreaRowProps) {
  const [local, control] = splitProps(props, [
    'label',
    'icon',
    'error',
    'hint',
    'valueText',
    'class',
  ]);

  return (
    <FieldRow
      label={local.label}
      icon={local.icon}
      error={local.error}
      hint={local.hint}
      valueText={local.valueText}
      class={[styles.row, local.class].filter(Boolean).join(' ')}
      labelClass={styles.label}
    >
      <TextArea
        {...control}
        class={styles.control}
        aria-invalid={local.error ? 'true' : undefined}
      />
    </FieldRow>
  );
}
