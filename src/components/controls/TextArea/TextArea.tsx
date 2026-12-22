// Texto de varias líneas: alto según el contenido. Sin etiqueta: la fila la pone
// al lado y alinea su primera línea. Con `boxed` se basta solo (texto libre).
import { splitProps } from 'solid-js';
import { useFieldA11y } from '../../fields/FieldRow/FieldRow.context';
import { useAutoSize } from './TextArea.hooks';
import styles from './TextArea.module.css';
import type { TextAreaProps } from './TextArea.types';

export default function TextArea(props: TextAreaProps) {
  const [local, native] = splitProps(props, [
    'value',
    'onInput',
    'class',
    'boxed',
  ]);
  const setRef = useAutoSize(() => local.value);

  const a11y = useFieldA11y(native);

  return (
    <textarea
      rows={1}
      {...native}
      {...a11y}
      ref={setRef}
      class={[styles.area, local.boxed && styles.boxed, local.class]
        .filter(Boolean)
        .join(' ')}
      // `field-sizing` ignora `rows`: en la caja es su alto mínimo
      style={local.boxed ? { '--_rows': native.rows ?? 3 } : undefined}
      data-part="textarea"
      value={local.value}
      onInput={(event) => local.onInput(event.currentTarget.value)}
    />
  );
}
