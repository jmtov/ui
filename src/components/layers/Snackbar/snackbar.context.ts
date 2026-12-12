import { type Accessor, createContext } from 'solid-js';
import type { SnackbarLayer } from '../../../overlay/overlay.types';

// Interno: lo que necesitan SnackbarOutlet y el host para dibujar los avisos.
export interface SnackbarRegion {
  layers: Accessor<SnackbarLayer[]>;
  /** Un SnackbarOutlet se monta: los avisos van ahí. Devuelve cómo soltarlo. */
  register: () => () => void;
  /** Hay un SnackbarOutlet montado (si no, el host dibuja uno flotante). */
  hasOutlet: Accessor<boolean>;
}

export const SnackbarRegionContext = createContext<SnackbarRegion>();
