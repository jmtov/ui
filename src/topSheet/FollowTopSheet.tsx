import { createEffect, type JSX, onCleanup } from 'solid-js';
import { isServer } from 'solid-js/web';
import styles from './FollowTopSheet.module.css';
import { topSheet } from './topSheet.store';

/**
 * Muda su contenido dentro de la hoja modal de arriba, y lo devuelve a su sitio
 * cuando no hay ninguna. Se mueven los nodos, sin volver a montarlos. Sacar un
 * popover del DOM lo cierra: los que estaban abiertos se vuelven a mostrar.
 */
export default function FollowTopSheet(props: { children: JSX.Element }) {
  let home: HTMLDivElement | undefined;
  let box: HTMLDivElement | undefined;

  createEffect(() => {
    const target = topSheet() ?? home;
    if (!target || !box || box.parentElement === target) return;
    const shown = [...box.querySelectorAll<HTMLElement>('[popover]')].filter(
      (element) => element.matches(':popover-open'),
    );
    target.append(box);
    for (const element of shown) element.showPopover();
  });
  // En el pre-render no hay DOM y los `onCleanup` sí corren.
  if (!isServer) onCleanup(() => box?.remove());

  return (
    <div ref={home} class={styles.follow}>
      <div ref={box} class={styles.follow}>
        {props.children}
      </div>
    </div>
  );
}
