import { createContext } from 'solid-js';
import type { OverlayStore } from './overlay.types';

// Lo que reparte `OverlayProvider`: el api y `forOwner`, con el que `useOverlay`
// la liga a quien lo llama. Interno: la app solo ve `OverlayApi`.
export const OverlayContext = createContext<Omit<OverlayStore, 'layers'>>();
