// Contenedor de una grilla de GridItem: columnas que se reparten solas según el
// ancho. Tonto: no sabe qué hay adentro (GridItem, un skeleton, una sección).
import type { JSX } from 'solid-js';
import styles from './ItemGrid.module.css';

export default function ItemGrid(props: {
  children: JSX.Element;
  className?: string;
}) {
  return (
    <div class={`${styles.grid} ${props.className ?? ''}`}>
      {props.children}
    </div>
  );
}
