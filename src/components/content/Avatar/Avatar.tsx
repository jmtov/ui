// Avatar: foto o iniciales de una persona. Tonto; si la foto no carga, muestra las iniciales.
import { createSignal, Show } from 'solid-js';
import { AVATAR_DEFAULT_SIZE } from './Avatar.constants';
import styles from './Avatar.module.css';
import type { AvatarProps } from './Avatar.types';
import { initialsOf } from './Avatar.utils';

export default function Avatar(props: AvatarProps) {
  // La última src que falló. Al cambiar src deja de coincidir y se reintenta.
  const [failedSrc, setFailedSrc] = createSignal<string | null>(null);
  const size = () => props.size ?? AVATAR_DEFAULT_SIZE;
  const imageSrc = () => {
    const src = props.src;
    return src && src !== failedSrc() ? src : null;
  };

  return (
    <span
      class={`${styles.avatar} ${styles[`avatar--${size()}`]} ${props.class ?? ''}`}
      data-part="avatar"
      data-size={size()}
      role="img"
      aria-label={props.name}
    >
      <Show when={imageSrc()} fallback={initialsOf(props.name)}>
        {(src) => (
          <img
            class={styles.avatar__img}
            src={src()}
            alt=""
            onError={() => setFailedSrc(src())}
          />
        )}
      </Show>
    </span>
  );
}
