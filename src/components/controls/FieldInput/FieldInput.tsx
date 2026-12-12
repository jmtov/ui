// Campo sin borde para una fila (FieldRow). Los atributos nativos van al <input>.
import { splitProps } from 'solid-js';
import { useFieldA11y } from '../../fields/FieldRow/FieldRow.context';
import styles from './FieldInput.module.css';
import type { FieldInputProps } from './FieldInput.types';

export default function FieldInput(props: FieldInputProps) {
  const [local, native] = splitProps(props, ['class']);
  const a11y = useFieldA11y(native);
  return (
    <input
      {...native}
      {...a11y}
      class={local.class ? `${styles.input} ${local.class}` : styles.input}
    />
  );
}
