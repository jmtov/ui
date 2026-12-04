// El "hueso" de un skeleton: un bloque que pulsa mientras llegan los datos.
// Tonto: el tamaño y la forma los pone quien lo usa (className o style).
import type { JSX } from 'solid-js';
import styles from './Bone.module.css';

// Para pintar una imagen real con el mismo pulso hasta que baje (GridItem).
export const boneClass = styles.bone;

export default function Bone(props: {
  className?: string;
  style?: JSX.CSSProperties;
}) {
  return (
    <div
      class={`${styles.bone} ${props.className ?? ''}`}
      style={props.style}
    />
  );
}
