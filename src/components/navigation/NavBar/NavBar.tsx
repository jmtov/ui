// Barra fija con los tabs de la app: una pastilla flotante con el ícono y el
// nombre de cada uno, y un fondo que se desliza hasta el activo. No sabe de
// rutas: cada app dice qué tab está activo y qué pasa al elegirlo. Tonta.
import { For, Show } from 'solid-js';
import { usePill } from '../../../hooks/usePill/usePill';
import styles from './NavBar.module.css';
import type { NavBarProps } from './NavBar.types';

export default function NavBar(props: NavBarProps) {
  const showLabels = () => props.showLabels ?? true;
  const pill = usePill('[aria-current="page"]', () =>
    props.tabs.map((tab) => tab.active),
  );
  return (
    <nav
      ref={pill.ref}
      class={`${styles.navbar} ${props.className ?? ''}`}
      aria-label={props.label}
    >
      <span
        class={styles.pill}
        data-animated={pill.animated() ? '' : undefined}
        style={pill.style()}
        aria-hidden="true"
      />
      <For each={props.tabs}>
        {(tab) => (
          <button
            type="button"
            class={styles.tab}
            aria-current={tab.active ? 'page' : undefined}
            aria-label={showLabels() ? undefined : tab.label}
            title={showLabels() ? undefined : tab.label}
            onClick={tab.onSelect}
          >
            <tab.icon />
            <Show when={showLabels()}>{tab.label}</Show>
          </button>
        )}
      </For>
    </nav>
  );
}
