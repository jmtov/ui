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
  /** El cuerpo sin margen lateral: cada sección pone el suyo. */
  bleed?: boolean;
  /** Foca el primer campo al abrir (por defecto). */
  autofocus?: boolean;
  children: JSX.Element;
};
