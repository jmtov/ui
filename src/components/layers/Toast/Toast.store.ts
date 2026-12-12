// Avisos cortos que no pertenecen a ninguna pantalla («Agregada a …»): un
// toast a la vez, global. Lo dibuja <Toast /> (montado una vez en el layout); cualquiera lo
// dispara con `showToast`. Uno nuevo reemplaza al anterior.

import { createSignal } from 'solid-js';

export type ToastTone = 'info' | 'error';

export type ToastMessage = { id: number; text: string; tone: ToastTone };

// el tiempo que se lee un aviso: más largo si el texto lo es
const BASE_MS = 3000;
const PER_CHAR_MS = 40;

const [toast, setToast] = createSignal<ToastMessage | null>(null);

export { toast };

let nextId = 0;
let timer: ReturnType<typeof setTimeout> | undefined;

export const hideToast = () => {
  clearTimeout(timer);
  setToast(null);
};

export function showToast(text: string, tone: ToastTone = 'info') {
  clearTimeout(timer);
  nextId += 1;
  const id = nextId;
  setToast({ id, text, tone });
  timer = setTimeout(
    () => {
      if (toast()?.id === id) setToast(null);
    },
    BASE_MS + text.length * PER_CHAR_MS,
  );
}
