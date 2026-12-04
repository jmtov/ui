// Llama a `callback` a intervalo fijo mientras `intervalMs()` da un número;
// con 0 o `false` queda en pausa (sin temporizador corriendo de fondo). Está
// aislado a propósito: hoy es un setInterval simple, y si algún día hay un
// canal en vivo, el reemplazo es este archivo y no cada pantalla que lo usa.
import { createEffect, onCleanup } from 'solid-js';

export function usePolling(
  callback: () => void,
  intervalMs: () => number | false,
) {
  createEffect(() => {
    const ms = intervalMs();
    if (!ms) return;
    const timer = setInterval(callback, ms);
    onCleanup(() => clearInterval(timer));
  });
}
