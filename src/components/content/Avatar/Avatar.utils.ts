// Iniciales de un nombre: la primera letra de sus dos primeras palabras.
export function initialsOf(name: string): string {
  const words = name.trim().replace(/^@/, '').split(/\s+/).filter(Boolean);
  return words
    .slice(0, 2)
    .map((word) => Array.from(word)[0] ?? '')
    .join('')
    .toLocaleUpperCase('es');
}
