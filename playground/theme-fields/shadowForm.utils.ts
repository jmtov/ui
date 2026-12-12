// Una sombra como formulario: cuánto se corre, cuánto difumina y de qué color.
// Varias sombras juntas (o `inset`) se editan como texto.

export interface Shadow {
  x: string;
  y: string;
  blur: string;
  spread: string;
  color: string;
}

export type ShadowForm = Shadow & { fn: 'shadow' | 'text'; text: string };

const LENGTH = String.raw`(-?\d*\.?\d+(?:rem|px|em)?)`;
const SHADOW = new RegExp(
  `^${LENGTH} ${LENGTH} ${LENGTH}(?: ${LENGTH})? ((?:rgba?|hsla?|oklch|color-mix|var)\\(.*\\)|#[\\da-fA-F]+)$`,
);
const ALPHA = /\/\s*(\d*\.?\d+)%\s*\)$/;

const EMPTY = { x: '0', y: '8px', blur: '24px', spread: '' };

export function parseShadow(value: string): ShadowForm {
  const text = value.replace(/\s+/g, ' ').trim();
  const found = text.match(SHADOW);
  const several = found && /\),/.test(found[5]) && !/^color-mix/.test(found[5]);
  if (!found || several)
    return { ...EMPTY, color: 'rgb(0 0 0 / 30%)', fn: 'text', text };
  const [, x, y, blur, spread = '', color] = found;
  return { x, y, blur, spread, color, fn: 'shadow', text };
}

export function composeShadow(form: ShadowForm): string {
  if (form.fn === 'text') return form.text;
  const { x, y, blur, spread, color } = form;
  return [x, y, blur, spread, color].filter(Boolean).join(' ');
}

/** La opacidad del color, si está escrita como `… / N%)`. */
export const alphaOf = (color: string) => color.match(ALPHA)?.[1];

export const withAlpha = (color: string, alpha: string) =>
  color.replace(ALPHA, `/ ${alpha || 0}%)`);
