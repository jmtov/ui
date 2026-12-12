// Campo sin borde para una fila (FieldRow). Los atributos nativos van al <input>.
import { splitProps } from 'solid-js';
import styles from './FieldInput.module.css';
import type { FieldInputProps } from './FieldInput.types';

export default function FieldInput(props: FieldInputProps) {
  const [local, native] = splitProps(props, ['class']);
  return (
    <input
      {...native}
      class={local.class ? `${styles.input} ${local.class}` : styles.input}
    />
  );
}
