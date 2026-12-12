/** `forward` si la nueva está a la derecha de la anterior. */
export function direction<K>(order: readonly K[], from: K, to: K) {
  return order.indexOf(to) > order.indexOf(from) ? 'forward' : 'back';
}
