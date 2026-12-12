// Fila con un texto de varias líneas. Alto según el contenido; la etiqueta va
// alineada con la primera línea.
import { splitProps } from 'solid-js';
import FieldRow from '../FieldRow/FieldRow';
import { useAutoSize } from './TextAreaRow.hooks';
import styles from './TextAreaRow.module.css';
import type { TextAreaRowProps } from './TextAreaRow.types';

export default function TextAreaRow(props: TextAreaRowProps) {
  const [local, native] = splitProps(props, [
    'label',
    'value',
    'onInput',
    'error',
    'hint',
    'class',
  ]);
  const setRef = useAutoSize(() => local.value);

  return (
    <FieldRow
      label={local.label}
      error={local.error}
      hint={local.hint}
      class={[styles.row, local.class].filter(Boolean).join(' ')}
      labelClass={styles.label}
    >
      <textarea
        rows={1}
        {...native}
        ref={setRef}
        class={styles.area}
        value={local.value}
        aria-invalid={local.error ? 'true' : undefined}
        onInput={(event) => local.onInput(event.currentTarget.value)}
      />
    </FieldRow>
  );
}
