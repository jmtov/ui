// Dibuja las capas abiertas y maneja lo que es común a todas: Esc cierra la
// de arriba (los popovers "manual" no lo hacen solos).
import {
  type Accessor,
  For,
  Match,
  onCleanup,
  onMount,
  Show,
  Switch,
  useContext,
} from 'solid-js';
import FollowTopSheet from '../topSheet/FollowTopSheet';
import ConfirmLayerView from './layers/ConfirmLayerView/ConfirmLayerView';
import MenuLayerView from './layers/MenuLayerView/MenuLayerView';
import SheetLayerView from './layers/SheetLayerView/SheetLayerView';
import type { Layer } from './overlay.types';
import { SnackbarStack } from './SnackbarOutlet';
import styles from './SnackbarOutlet.module.css';
import { SnackbarRegionContext } from './snackbar.context';

export default function OverlayHost(props: { layers: Accessor<Layer[]> }) {
  const region = useContext(SnackbarRegionContext);

  function handleKeyDown(event: KeyboardEvent) {
    // una hoja no modal ya lo atendió
    if (event.key !== 'Escape' || event.defaultPrevented) return;
    // un snackbar no es modal: Esc no lo cierra
    const top = props
      .layers()
      .findLast((layer) => layer.kind !== 'snackbar' && layer.open());
    if (!top) return;
    // que el mismo Escape no cierre además la hoja `<dialog>` de debajo
    event.preventDefault();
    top.cancel();
  }

  onMount(() => {
    document.addEventListener('keydown', handleKeyDown);
    onCleanup(() => document.removeEventListener('keydown', handleKeyDown));
  });

  return (
    <>
      <Show when={region && !region.hasOutlet()}>
        <FollowTopSheet>
          <SnackbarStack class={styles.floating} />
        </FollowTopSheet>
      </Show>
      <For each={props.layers()}>
        {(layer) => (
          <Switch>
            <Match when={layer.kind === 'confirm' && layer}>
              {(confirm) => <ConfirmLayerView layer={confirm()} />}
            </Match>
            <Match when={layer.kind === 'menu' && layer}>
              {(menu) => (
                <FollowTopSheet>
                  <MenuLayerView layer={menu()} />
                </FollowTopSheet>
              )}
            </Match>
            <Match when={layer.kind === 'sheet' && layer}>
              {(sheet) => <SheetLayerView layer={sheet()} />}
            </Match>
          </Switch>
        )}
      </For>
    </>
  );
}
