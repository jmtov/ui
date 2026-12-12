/**
 * Al entrar al campo queda todo seleccionado. WebKit deshace esa selección al
 * soltar el toque que lo enfocó, así que ese `mouseup` (y solo ese) se anula.
 */
export function useSelectOnFocus(enabled: () => boolean | undefined) {
  let arriving = false;
  return {
    select: (field: HTMLInputElement) => {
      if (enabled()) field.select();
    },
    onMouseDown: (event: MouseEvent) => {
      arriving = !!enabled() && document.activeElement !== event.currentTarget;
    },
    onMouseUp: (event: MouseEvent) => {
      if (arriving) event.preventDefault();
      arriving = false;
    },
  };
}
