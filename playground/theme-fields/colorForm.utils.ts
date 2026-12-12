// Un color del tema como formulario: una mezcla de dos, otra variable o texto.

export type ColorFn = 'mix' | 'ref' | 'text';

export interface ColorForm {
  fn: ColorFn;
  /** `--x` o `transparent`. */
  a: string;
  /** Vacío: el resto. */
  pa: string;
  b: string;
  pb: string;
  text: string;
}

const COLOR = String.raw`(var\(\s*--[\w-]+\s*\)|transparent)`;
const PERCENT = String.raw`(?:\s+(\d*\.?\d+)%)?`;
const MIX = new RegExp(
  `^color-mix\\(\\s*in srgb,\\s*${COLOR}${PERCENT}\\s*,\\s*${COLOR}${PERCENT}\\s*\\)$`,
);
const REF = /^var\(\s*(--[\w-]+)\s*\)$/;

const name = (color: string) => color.match(/--[\w-]+/)?.[0] ?? color;
const css = (color: string) =>
  color.startsWith('--') ? `var(${color})` : color;

export function parseColor(value: string): ColorForm {
  const text = value.replace(/\s+/g, ' ').trim();
  const empty = { a: '--fg', pa: '50', b: '--bg', pb: '', text };
  const mix = text.match(MIX);
  if (mix) {
    const [, a, pa = '', b, pb = ''] = mix;
    return { fn: 'mix', a: name(a), pa, b: name(b), pb, text };
  }
  const only = text.match(REF);
  if (only) return { ...empty, fn: 'ref', a: only[1] };
  return { ...empty, fn: 'text' };
}

export function composeColor({ fn, a, pa, b, pb, text }: ColorForm): string {
  if (fn === 'text') return text;
  if (fn === 'ref') return css(a);
  const part = (color: string, percent: string) =>
    percent ? `${css(color)} ${percent}%` : css(color);
  return `color-mix(in srgb, ${part(a, pa)}, ${part(b, pb)})`;
}

/** Lo configurado, en corto: «62 % --fg + 38 % --bg». */
export function describeColor(form: ColorForm): string {
  if (form.fn === 'ref') return form.a;
  if (form.fn === 'text') return form.text;
  // sin ningún porcentaje, mitad y mitad
  const rest = (other: string) => (other ? 100 - Number(other) : 50);
  const pa = form.pa ? Number(form.pa) : rest(form.pb);
  const pb = form.pb ? Number(form.pb) : rest(form.pa);
  return `${pa} % ${form.a} + ${pb} % ${form.b}`;
}
