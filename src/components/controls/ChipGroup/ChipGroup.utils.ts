/** Prende el id si estaba apagado, o lo apaga si estaba prendido; sin mutar `ids`. */
export function toggleId(ids: readonly string[], id: string): string[] {
  return ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
}
