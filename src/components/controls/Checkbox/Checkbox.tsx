// Casilla con el tamaño, el color y el radio del tema. El <input> es el nativo
// (teclado, formularios y lector de pantalla); la marca es un ícono encima.
// Sin etiqueta propia: va dentro de un <label> o con aria-label.
import Check from 'lucide-solid/icons/check';
import { splitProps } from 'solid-js';
import { useFieldA11y } from '../../fields/FieldRow/FieldRow.context';
import styles from './Checkbox.module.css';
import type { CheckboxProps } from './Checkbox.types';

export default function Checkbox(props: CheckboxProps) {
  const [local, native] = splitProps(props, [
    'checked',
    'onChange',
    'tone',
    'class',
  ]);
  const a11y = useFieldA11y(native);

  return (
    <span
      data-part="checkbox"
      data-tone={local.tone ?? 'default'}
      class={[styles.box, local.class].filter(Boolean).join(' ')}
    >
      <input
        {...native}
        {...a11y}
        type="checkbox"
        class={styles.input}
        checked={local.checked}
        onChange={(event) => local.onChange(event.currentTarget.checked)}
      />
      <Check class={styles.mark} aria-hidden="true" />
    </span>
  );
}
