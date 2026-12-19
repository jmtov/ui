// Dónde se dibujan los snackbar abiertos con `overlay.snackbar`. La app lo
// pone una vez, donde deben vivir (normalmente encima de la barra de
// navegación); varios a la vez quedan en columna. Sin uno montado, el host
// dibuja la misma pila flotando abajo de la pantalla (`SnackbarStack` suelto).
import { For, onCleanup, onMount, useContext } from 'solid-js';
import OwnedLayer from '../../../overlay/OwnedLayer';
import FollowTopSheet from '../../../topSheet/FollowTopSheet';
import { topSheet } from '../../../topSheet/topSheet.store';
import SnackbarLayerView from './SnackbarLayerView';
import styles from './SnackbarOutlet.module.css';
import { SnackbarRegionContext } from './snackbar.context';

export function SnackbarStack(props: { class?: string }) {
  const region = useContext(SnackbarRegionContext);
  return (
    <div class={`${styles.stack} ${props.class ?? ''}`}>
      <For each={region?.layers()}>
        {(layer) => (
          <OwnedLayer owner={layer.owner}>
            {() => <SnackbarLayerView layer={layer} />}
          </OwnedLayer>
        )}
      </For>
    </div>
  );
}

export default function SnackbarOutlet(props: { class?: string }) {
  const region = useContext(SnackbarRegionContext);
  if (!region) {
    throw new Error('SnackbarOutlet debe usarse dentro de <OverlayProvider>');
  }
  onMount(() => {
    const release = region.register();
    onCleanup(release);
  });
  // Dentro de una hoja no está el hueco de la app: flota como la del host.
  return (
    <FollowTopSheet>
      <SnackbarStack class={topSheet() ? styles.floating : props.class} />
    </FollowTopSheet>
  );
}
