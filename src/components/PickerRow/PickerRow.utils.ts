// Abre el selector nativo. `showPicker` lanza al momento si no hubo gesto o no
// está permitido; sin él, el control igual se puede editar.
export function openPicker(input: HTMLInputElement) {
  try {
    input.showPicker?.();
  } catch {
    // nada que hacer: queda el control nativo
  }
}
