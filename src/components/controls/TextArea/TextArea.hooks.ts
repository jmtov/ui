import { createEffect, onMount } from 'solid-js';

/**
 * Alto según el texto. Con `field-sizing: content` el navegador lo hace solo;
 * sin soporte se ajusta a mano con `scrollHeight`. Devuelve el ref del textarea.
 */
export function useAutoSize(value: () => string) {
  let element: HTMLTextAreaElement | undefined;
  const native =
    typeof CSS !== 'undefined' && CSS.supports('field-sizing', 'content');

  function resize() {
    if (native || !element) return;
    element.style.height = 'auto';
    if (element.scrollHeight > 0) {
      element.style.height = `${element.scrollHeight}px`;
    }
  }

  onMount(resize);
  createEffect(() => {
    value();
    resize();
  });

  return (node: HTMLTextAreaElement) => {
    element = node;
  };
}
