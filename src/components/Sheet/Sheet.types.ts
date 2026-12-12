import type { JSX } from 'solid-js';

export type SheetProps = {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  icon?: JSX.Element;
  headerRight?: JSX.Element;
  fullScreen?: boolean;
  /** Con `fullScreen`: hasta el borde de arriba de la pantalla. */
  edgeToEdge?: boolean;
  /** Foca el primer campo al abrir (por defecto). */
  autofocus?: boolean;
  /** El cuerpo no trae margen lateral: cada sección pone el suyo (`--gutter`). */
  children: JSX.Element;
};
