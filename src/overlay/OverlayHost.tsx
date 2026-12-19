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
import ConfirmLayerView from '../components/layers/ConfirmDialog/ConfirmLayerView';
import MenuPanel from '../components/layers/MenuPanel/MenuPanel';
import SheetLayerView from '../components/layers/Sheet/SheetLayerView';
import { SnackbarStack } from '../components/layers/Snackbar/SnackbarOutlet';
import styles from '../components/layers/Snackbar/SnackbarOutlet.module.css';
import { SnackbarRegionContext } from '../components/layers/Snackbar/snackbar.context';
import FollowTopSheet from '../topSheet/FollowTopSheet';
import OwnedLayer from './OwnedLayer';
import type { Layer } from './overlay.types';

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
              {(confirm) => (
                <OwnedLayer owner={confirm().owner}>
                  {() => <ConfirmLayerView layer={confirm()} />}
                </OwnedLayer>
              )}
            </Match>
            <Match when={layer.kind === 'menu' && layer}>
              {(menu) => (
                <FollowTopSheet>
                  <OwnedLayer owner={menu().owner}>
                    {() => <MenuPanel layer={menu()} />}
                  </OwnedLayer>
                </FollowTopSheet>
              )}
            </Match>
            <Match when={layer.kind === 'sheet' && layer}>
              {(sheet) => (
                <OwnedLayer owner={sheet().owner}>
                  {() => <SheetLayerView layer={sheet()} />}
                </OwnedLayer>
              )}
            </Match>
          </Switch>
        )}
      </For>
    </>
  );
}
