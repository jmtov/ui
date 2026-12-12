import { onCleanup, onMount } from 'solid-js';
import { hiddenSides } from './scrollFade.utils';

/**
 * Marca `data-fade-start` / `data-fade-end` en un contenedor que se desplaza en
 * horizontal, para difuminar el borde del lado donde queda contenido (ver
 * scrollFade.module.css). Devuelve el `ref`.
 */
export function useScrollFade() {
  let element: HTMLElement | undefined;

  onMount(() => {
    const box = element;
    if (!box) return;
    const update = () => {
      const sides = hiddenSides(box);
      box.toggleAttribute('data-fade-start', sides.start);
      box.toggleAttribute('data-fade-end', sides.end);
    };
    update();
    box.addEventListener('scroll', update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(box);
    const children = new MutationObserver(update);
    children.observe(box, { childList: true });
    onCleanup(() => {
      box.removeEventListener('scroll', update);
      resize.disconnect();
      children.disconnect();
    });
  });

  return (node: HTMLElement) => {
    element = node;
  };
}
