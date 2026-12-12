// Pastilla seleccionable — un valor que se prende o se apaga. Tonta.
import { type JSX, Show } from 'solid-js';
import styles from './Chip.module.css';

type Props = {
  active?: boolean;
  // 'md' para cuando se toca con el dedo y hay lugar
  size?: 'sm' | 'md'; // default "sm"
  icon?: JSX.Element; // al inicio
  disabled?: boolean;
  onClick?: () => void;
  children: JSX.Element;
};

export default function Chip(props: Props) {
  return (
    <button
      type="button"
      class={styles.chip}
      data-part="chip"
      classList={{
        [styles['chip--md']]: props.size === 'md',
        [styles['chip--active']]: !!props.active,
      }}
      aria-pressed={props.active}
      disabled={props.disabled}
      onClick={() => props.onClick?.()}
    >
      <Show when={props.icon}>
        <span class={styles.chip__icon} aria-hidden="true">
          {props.icon}
        </span>
      </Show>
      {props.children}
    </button>
  );
}
