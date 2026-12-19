// Punto único de montaje de las capas de la app. Quien quiera abrir un
// diálogo o un menú lo pide con `useOverlay()` (confirm / menu); no monta
// nada por su cuenta.
import { createMemo, createSignal, onMount, type ParentProps } from 'solid-js';
import { SnackbarRegionContext } from '../components/layers/Snackbar/snackbar.context';
import { installPopoverPolyfill } from '../utils/popover.polyfill';
import OverlayHost from './OverlayHost';
import { OverlayContext } from './overlay.context';
import { createOverlayStore } from './overlay.store';
import type { SnackbarLayer } from './overlay.types';

export default function OverlayProvider(
  props: ParentProps<{
    // Tope de snackbar apilados: al abrir otro con el cupo lleno, sale el más
    // viejo. Sin él, sin tope.
    maxSnackbars?: number;
  }>,
) {
  // Safari antiguo no trae `popover`: las capas llaman showPopover() directo.
  // onMount no corre en el servidor, así que el SSR no toca el DOM.
  onMount(installPopoverPolyfill);
  const store = createOverlayStore({
    maxSnackbars: () => props.maxSnackbars,
  });
  const snackbars = createMemo(() =>
    store
      .layers()
      .filter((layer): layer is SnackbarLayer => layer.kind === 'snackbar'),
  );
  // cuántos SnackbarOutlet hay montados; con alguno, el host no dibuja el suyo
  const [outlets, setOutlets] = createSignal(0);
  const region = {
    layers: snackbars,
    hasOutlet: () => outlets() > 0,
    register: () => {
      setOutlets((count) => count + 1);
      return () => setOutlets((count) => count - 1);
    },
  };

  return (
    <OverlayContext.Provider
      value={{
        isOpen: store.isOpen,
        confirm: store.confirm,
        menu: store.menu,
        sheet: store.sheet,
        snackbar: store.snackbar,
        forOwner: store.forOwner,
      }}
    >
      <SnackbarRegionContext.Provider value={region}>
        {props.children}
        <OverlayHost layers={store.layers} />
      </SnackbarRegionContext.Provider>
    </OverlayContext.Provider>
  );
}
