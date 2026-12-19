// Monta el contenido de una capa con el contexto de quien la abrió. El host
// dibuja las capas bajo el `OverlayProvider`, así que sin esto una hoja no vería
// los providers que la app puso debajo de él. `createRoot(…, owner)` solo presta
// el owner para buscar contexto: el root no cuelga de él, y la capa sigue viva
// aunque quien la abrió se desmonte (un menú que abre una hoja y desaparece).
// El root se descarta con la fila del host: cuando la capa termina de salir.
// El contexto es del árbol de owners, no del DOM: reubicar nodos (FollowTopSheet)
// no lo afecta.
import { createRoot, type JSX, type Owner, onCleanup } from 'solid-js';

export default function OwnedLayer(props: {
  owner?: Owner | null;
  children: () => JSX.Element;
}) {
  const owner = props.owner;
  if (!owner) return props.children();
  let dispose = () => {};
  const view = createRoot((disposeRoot) => {
    dispose = disposeRoot;
    return props.children();
  }, owner);
  onCleanup(dispose);
  return view;
}
