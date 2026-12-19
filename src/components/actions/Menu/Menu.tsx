// Menú "..." (o un botón con texto) que abre una lista de opciones. La lista no
// vive acá: la dibuja el OverlayHost (uno solo para toda la app, colgado del
// botón que se toque) — así una lista de 50 filas no monta 50 menús. Este
// componente es solo el trigger.

import Ellipsis from 'lucide-solid/icons/ellipsis';
import { Show } from 'solid-js';
import { useOverlay } from '../../../overlay/useOverlay';
import Button from '../Button/Button';
import IconButton from '../IconButton/IconButton';
import styles from './Menu.module.css';
import type { MenuContent, MenuProps } from './Menu.types';

export default function Menu(props: MenuProps) {
  const overlay = useOverlay();
  let anchorRef: HTMLSpanElement | undefined;

  const content = (): MenuContent => ({
    groups: props.groups ?? [{ items: props.items ?? [] }],
    note: props.note,
    header: props.header,
  });
  const open = () => {
    props.onOpen?.();
    if (anchorRef) overlay.menu(anchorRef, content);
  };

  return (
    // Envoltorio como ancla: IconButton y Button no exponen su <button>.
    <span
      ref={anchorRef}
      class={[styles.anchor, props.class].filter(Boolean).join(' ')}
      data-part="menu-trigger"
    >
      <Show
        when={props.trigger?.label}
        fallback={
          <IconButton
            label={props.label}
            variant="ghost"
            size={props.trigger?.size ?? 'sm'}
            aria-haspopup="menu"
            icon={props.trigger?.icon ?? Ellipsis}
            onClick={open}
          />
        }
      >
        {(text) => (
          <Button
            icon={props.trigger?.icon}
            size={
              props.trigger?.size === 'xxs' ? undefined : props.trigger?.size
            }
            variant={props.trigger?.variant}
            aria-haspopup="menu"
            // quien dice en voz alta lo que ve tiene que acertarle: el nombre
            // incluye el texto del botón
            aria-label={
              props.label.includes(text())
                ? props.label
                : `${text()} · ${props.label}`
            }
            onClick={open}
          >
            {text()}
          </Button>
        )}
      </Show>
    </span>
  );
}
