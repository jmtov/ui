/** La clase de un valor, por cómo se llama la variable y lo que vale. */
export type TokenKind = 'length' | 'time' | 'color' | 'number' | 'other';

export function kindOf(name: string, value: string): TokenKind {
  if (/duration/.test(name)) return 'time';
  if (
    /color|-bg$|^--(bg|fg|accent|success|warning|danger|muted|faint|line|border|scrim|thumb|mark)$|^--on-|^--surface(?!.*(opacity|filter))|-thumb$|-mark$|-knob$|-line$/.test(
      name,
    )
  )
    return 'color';
  if (/scale|weight|leading|ratio|opacity|^--z-/.test(name)) return 'number';
  if (
    /radius|size|space|height|width|gap|padding|gutter|offset|min$/.test(name)
  )
    return 'length';
  if (/\d(rem|px|em)\b/.test(value)) return 'length';
  return 'other';
}
