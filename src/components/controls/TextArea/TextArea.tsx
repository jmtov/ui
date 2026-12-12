// Texto de varias líneas: alto según el contenido. Sin etiqueta: la fila la pone
// al lado y alinea su primera línea.
import { splitProps } from 'solid-js';
import { useFieldA11y } from '../../fields/FieldRow/FieldRow.context';
import { useAutoSize } from './TextArea.hooks';
import styles from './TextArea.module.css';
import type { TextAreaProps } from './TextArea.types';

export default function TextArea(props: TextAreaProps) {
  const [local, native] = splitProps(props, ['value', 'onInput', 'class']);
  const setRef = useAutoSize(() => local.value);

  const a11y = useFieldA11y(native);

  return (
    <textarea
      rows={1}
      {...native}
      {...a11y}
      ref={setRef}
      class={[styles.area, local.class].filter(Boolean).join(' ')}
      value={local.value}
      onInput={(event) => local.onInput(event.currentTarget.value)}
    />
  );
}
