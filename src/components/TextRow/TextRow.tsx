// Fila con etiqueta y campo de texto. Los atributos nativos pasan al <input>.
import { splitProps } from 'solid-js';
import FieldRow from '../FieldRow/FieldRow';
import { useSelectOnFocus } from './TextRow.hooks';
import styles from './TextRow.module.css';
import type { TextRowProps } from './TextRow.types';
import { callFocus } from './TextRow.utils';

export default function TextRow(props: TextRowProps) {
  const [local, rest] = splitProps(props, [
    'label',
    'value',
    'onInput',
    'selectOnFocus',
    'onFocus',
    'class',
  ]);

  const selection = useSelectOnFocus(() => local.selectOnFocus);

  return (
    <FieldRow label={local.label} class={local.class}>
      <input
        autocomplete="off"
        {...rest}
        class={styles.input}
        value={local.value}
        onInput={(event) => local.onInput(event.currentTarget.value)}
        on:mousedown={selection.onMouseDown}
        on:mouseup={selection.onMouseUp}
        onFocus={(event) => {
          selection.select(event.currentTarget);
          callFocus(local.onFocus, event);
        }}
      />
    </FieldRow>
  );
}
