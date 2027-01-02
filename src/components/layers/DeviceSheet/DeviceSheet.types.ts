import type { SheetLayerProps } from '../../../overlay/overlay.types';

// Los estados de un emparejado, como `KeptStatus` de `@enrique/offline-kit`.
export type PairedStatus =
  | 'waiting'
  | 'connecting'
  | 'syncing'
  | 'connected'
  | 'failed'
  | 'unreachable';

export type DeviceSheetProps = SheetLayerProps & {
  name: string;
  status: PairedStatus;
  // Cambios llegados en esta conexión.
  received: number;
  // Fechas ya escritas: cada app las formatea como en el resto de sus pantallas.
  pairedAt: string;
  seenAt: string;
  onForget: () => void;
};
