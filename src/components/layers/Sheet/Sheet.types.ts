import type { JSX } from 'solid-js';

export type SheetProps = {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  /** El título solo para lectores de pantalla: el contenido ya lo muestra. */
  titleHidden?: boolean;
  icon?: JSX.Element;
  headerRight?: JSX.Element;
  fullScreen?: boolean;
  /** Con `fullScreen`: hasta el borde de arriba de la pantalla. */
  edgeToEdge?: boolean;
  /** De dónde sale (por omisión, `bottom`). A un costado no se arrastra. */
  side?: 'bottom' | 'right' | 'left';
  /** `false`: sin velo, y la página de atrás sigue usable y se desplaza. */
  modal?: boolean;
  /** Botón para cerrar en la cabecera. Por omisión, a un costado o sin velo. */
  closeButton?: boolean;
  /** Foca el primer campo al abrir (por defecto). */
  autofocus?: boolean;
  /** El cuerpo no trae margen lateral: cada sección pone el suyo (`--gutter`). */
  children: JSX.Element;
};
