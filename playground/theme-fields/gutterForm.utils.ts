// El margen lateral como formulario: cuánto es, y si además respeta la zona
// segura del teléfono. Con ella son dos valores, izquierdo y derecho.

export interface GutterForm {
  /** `--x` o un número con su unidad. */
  amount: string;
  safe: boolean;
}

const OPERAND = String.raw`(var\(\s*--[\w-]+\s*\)|\d*\.?\d+(?:rem|px|em))`;
const side = (name: string) =>
  `max\\(\\s*${OPERAND}\\s*,\\s*env\\(\\s*safe-area-inset-${name}\\s*(?:,\\s*[^)]*)?\\)\\s*\\)`;
const SAFE = new RegExp(`^${side('left')}\\s+${side('right')}$`);
const PLAIN = new RegExp(`^${OPERAND}$`);

const bare = (operand: string) => operand.match(/--[\w-]+/)?.[0] ?? operand;
const css = (operand: string) =>
  operand.startsWith('--') ? `var(${operand})` : operand;

/** `null` si tiene otra forma (lados distintos, otra cuenta…). */
export function parseGutter(value: string): GutterForm | null {
  const text = value.replace(/\s+/g, ' ').trim();
  const safe = text.match(SAFE);
  if (safe && bare(safe[1]) === bare(safe[2]))
    return { amount: bare(safe[1]), safe: true };
  const plain = text.match(PLAIN);
  return plain ? { amount: bare(plain[1]), safe: false } : null;
}

export function composeGutter({ amount, safe }: GutterForm): string {
  if (!safe) return css(amount);
  const at = (name: string) =>
    `max(${css(amount)}, env(safe-area-inset-${name}, 0px))`;
  return `${at('left')} ${at('right')}`;
}

export const describeGutter = ({ amount, safe }: GutterForm) =>
  safe ? `${amount} + zona segura` : amount;
