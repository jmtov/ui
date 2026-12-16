// Pie de una hoja con las acciones que deben verse siempre: pegado al borde de abajo del
// cuerpo de la hoja mientras este se desplaza. Con el teclado abierto se suelta (la hoja
// rellena abajo lo que el teclado tapa; pegado, flotaría a media pantalla).
// Va dentro del contenido de la hoja; la disposición de lo que lleva es de quien lo usa (`class`).
import styles from './StickyFooter.module.css';
import type { StickyFooterProps } from './StickyFooter.types';

export default function StickyFooter(props: StickyFooterProps) {
  return (
    // el atributo le avisa a la hoja que no ponga su propio aire abajo
    <div
      class={[styles.footer, props.class].filter(Boolean).join(' ')}
      data-part="sticky-footer"
      data-sticky-footer
    >
      {props.children}
    </div>
  );
}
