import type { PairingResult } from './PairingSheet.types';

const plural = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`;

/** «Recibiste 3 registros y enviaste 5», o que ya estaban al día. */
export function describePairingResult(result: PairingResult): string {
  const received = Object.values(result.received).reduce(
    (total, item) => total + item.added + item.updated,
    0,
  );
  if (received === 0 && result.sent === 0) {
    return 'Los dos dispositivos ya estaban al día.';
  }
  const text = `Recibiste ${plural(received, 'registro', 'registros')} y enviaste ${plural(result.sent, 'registro', 'registros')}.`;
  return result.invalid > 0
    ? `${text} ${plural(result.invalid, 'registro no era válido y se ignoró', 'registros no eran válidos y se ignoraron')}.`
    : text;
}
