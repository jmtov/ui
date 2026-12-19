import { getOwner, useContext } from 'solid-js';
import { OverlayContext } from './overlay.context';

// Se llama en el setup de un componente o hook: captura su owner, y toda capa
// que abra el api devuelto monta su contenido con el contexto de ese lugar
// (los providers de la app que están debajo del `OverlayProvider` también se
// ven en la hoja). Llamado fuera de un componente, las capas usan el contexto
// del host.
export function useOverlay() {
  const ctx = useContext(OverlayContext);
  if (!ctx) {
    throw new Error('useOverlay debe usarse dentro de <OverlayProvider>');
  }
  return ctx.forOwner(getOwner());
}
