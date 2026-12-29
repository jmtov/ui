/** `80000` o `$ 80.000` son `80.000`; sin cifras, vacío. */
export function groupDigits(text: string, separator = '.'): string {
  const digits = text.replace(/\D/g, '').replace(/^0+(?=\d)/, '');
  return digits.replace(/\B(?=(\d{3})+$)/g, separator);
}

/** Dónde queda el cursor para que siga detrás de la misma cifra. */
export function caretAfter(text: string, digits: number): number {
  let seen = 0;
  let index = 0;
  while (index < text.length && seen < digits) {
    if (/\d/.test(text.charAt(index))) seen += 1;
    index += 1;
  }
  return index;
}
