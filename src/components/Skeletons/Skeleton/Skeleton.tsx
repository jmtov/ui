// El "hueso" de un skeleton: un bloque que pulsa mientras llegan los datos.
// Tonto: el tamaño y la forma los pone quien lo usa (props o clases con
// --skeleton-w/h/r).
import type { JSX } from 'solid-js';
import styles from './Skeleton.module.css';
import type { SkeletonProps } from './Skeleton.types';

// Para pintar una imagen real con el mismo pulso hasta que baje (GridItem).
export const skeletonClass = styles.skeleton;

export default function Skeleton(props: SkeletonProps) {
  // función: así cambia cuando cambian las props. El style de quien lo usa va al
  // final y gana sobre width/height/radius.
  const style = () =>
    ({
      '--skeleton-w': props.width,
      '--skeleton-h': props.height,
      '--skeleton-r': props.radius,
      ...props.style,
    }) as JSX.CSSProperties;
  return (
    <div
      data-part="skeleton"
      aria-hidden="true"
      class={
        props.class ? `${styles.skeleton} ${props.class}` : styles.skeleton
      }
      style={style()}
    />
  );
}
