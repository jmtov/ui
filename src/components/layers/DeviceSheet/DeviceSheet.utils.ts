import type { DotProps } from '../../content/Dot/Dot.types';
import type { PairedStatus } from './DeviceSheet.types';

const DEVICE_TEXT = {
  waiting: 'Desconectado',
  connecting: 'Conectando…',
  syncing: 'Sincronizando…',
  connected: 'Conectado',
  failed: 'No se logra conectar · reintentando',
  unreachable: 'Sin conexión con el servidor · reintentando',
} as const;

/** El renglón de un emparejado. */
export function describeDeviceStatus(
  status: PairedStatus,
  received: number,
): string {
  if (status !== 'connected' || received === 0) return DEVICE_TEXT[status];
  const noun = received === 1 ? 'cambio recibido' : 'cambios recibidos';
  return `Conectado · ${received} ${noun}`;
}

const DEVICE_DOT: Record<PairedStatus, Pick<DotProps, 'tone' | 'blink'>> = {
  waiting: { tone: 'muted' },
  connecting: { tone: 'success', blink: true },
  syncing: { tone: 'success', blink: true },
  connected: { tone: 'success' },
  failed: { tone: 'danger' },
  unreachable: { tone: 'danger' },
};

/** Cómo se pinta su punto: `<Dot {...deviceDot(status)} />`. */
export const deviceDot = (status: PairedStatus) => DEVICE_DOT[status];
