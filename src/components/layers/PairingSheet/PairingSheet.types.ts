import type { SheetLayerProps } from '../../../overlay/overlay.types';

export type PairingStep =
  | 'choose'
  | 'show'
  | 'scan'
  | 'connecting'
  | 'confirm'
  | 'syncing'
  | 'done'
  | 'error';

// Lo que trajo la primera ronda.
export interface PairingResult {
  received: Record<string, { added: number; updated: number }>;
  sent: number;
  invalid: number;
}

// Lo que la hoja pide: es la forma de `createPairingFlow` de `@enrique/offline-kit`,
// sin depender de él.
export interface PairingFlowView {
  step: () => PairingStep;
  code: () => string;
  notice: () => string;
  problem: () => string;
  result: () => PairingResult | undefined;
  copied: () => boolean;
  show: () => void;
  scan: () => void;
  receive: (text: string) => void;
  paste: () => void | Promise<void>;
  copy: () => void | Promise<void>;
  accept: () => void | Promise<void>;
  restart: () => void;
}

export type PairingSheetProps = SheetLayerProps & {
  flow: PairingFlowView;
  // El nombre que ve la persona.
  appName: string;
};
