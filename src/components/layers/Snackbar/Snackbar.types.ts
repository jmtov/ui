import type { JSX } from 'solid-js';

export type SnackbarTone = 'default' | 'danger' | 'success';

export interface SnackbarAction {
  /** Etiqueta y tooltip: el botón es solo el ícono. */
  label: string;
  icon: JSX.Element;
  onClick: () => void;
}

export interface SnackbarProps {
  /** Está haciendo la animación de salida (la capa lo desmonta al terminar). */
  closing?: boolean;
  /** Una línea: si no cabe, se desliza (TextMarquee). */
  message: string;
  /** Una línea, más chica y tenue; igual que `message`, se desliza si no cabe. */
  detail?: string;
  icon?: JSX.Element; // al inicio
  tone?: SnackbarTone; // default "default"
  action?: SnackbarAction;
  /** Con esto, el mensaje es un botón: tocarlo la ejecuta. La «X» y la acción siguen aparte. */
  onClick?: () => void;
  /** Con esto aparece el botón de cerrar. */
  onClose?: () => void;
  closeLabel?: string; // default "Cerrar"
  class?: string;
}
