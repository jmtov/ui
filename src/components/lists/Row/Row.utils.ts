import { isPlainClick } from '../../actions/Button/Button.utils';

export type RowTag = 'a' | 'button' | 'div';

// Con enlace (y no deshabilitada) es un <a>; con acción, un <button>; si no, un
// <div> que no es ni parece botón.
export function rowTag(props: {
  href?: string;
  onClick?: unknown;
  disabled?: boolean;
}): RowTag {
  if (props.href && !props.disabled) return 'a';
  if (props.href || props.onClick) return 'button';
  return 'div';
}

// Con enlace y onClick, un clic normal llama onClick sin navegar. Con
// modificadores (o sin onClick) lo deja al navegador.
export function handleRowClick(
  event: MouseEvent,
  props: { href?: string; onClick?: (event: MouseEvent) => void },
) {
  if (!props.onClick) return;
  if (props.href) {
    if (!isPlainClick(event)) return;
    event.preventDefault();
  }
  props.onClick(event);
}
