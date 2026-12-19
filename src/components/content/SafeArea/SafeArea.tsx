// Contenedor que respeta el área segura del teléfono (notch, barra de estado, indicador de
// inicio) en los lados que se le piden, con padding. Los fondos sangran hasta el borde; lo que
// se lee o se toca va dentro de uno de estos.
import styles from './SafeArea.module.css';
import type { SafeAreaProps } from './SafeArea.types';

export default function SafeArea(props: SafeAreaProps) {
  const classes = () =>
    [...props.edges.map((edge) => styles[edge]), props.class]
      .filter(Boolean)
      .join(' ');
  return (
    <div class={classes()} ref={props.ref}>
      {props.children}
    </div>
  );
}
