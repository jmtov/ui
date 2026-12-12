import { createComputed, createSignal, untrack } from 'solid-js';

// Lo último que la hoja mostró estando abierta. Al cerrarse, quien la usa suele
// vaciar de golpe título, íconos y contenido (porque ya no hay nada
// seleccionado); sin esto la hoja saldría vacía y encogida. Con esto sale tal
// como estaba. Se actualiza solo mientras `open` es true.
export function retainWhileOpen<T>(
  open: () => boolean,
  value: () => T,
): () => T {
  const [kept, setKept] = createSignal<T>(untrack(value));
  createComputed(() => {
    if (open()) {
      const next = value();
      setKept(() => next);
    }
  });
  return kept;
}
