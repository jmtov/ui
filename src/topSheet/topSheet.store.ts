// Las hojas modales abiertas, en orden. Con un `<dialog>` modal todo lo que
// queda fuera de él está inerte: lo que flota (menús, confirmaciones, avisos,
// tooltip) tiene que vivir dentro de la de arriba. Ver FollowTopSheet.
import { createSignal } from 'solid-js';

const [sheets, setSheets] = createSignal<HTMLElement[]>([]);

/** La hoja modal de arriba, si hay alguna. */
export const topSheet = () => sheets().at(-1);

/** Anota una hoja que pasa a ser modal; devuelve cómo quitarla. */
export function registerSheet(sheet: HTMLElement): () => void {
  setSheets((all) => [...all, sheet]);
  return () => setSheets((all) => all.filter((other) => other !== sheet));
}
