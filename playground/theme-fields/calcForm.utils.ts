// Una medida que sale de otras como formulario: un producto, otra variable o
// texto. Un operando es `--x` o un número con su unidad.

export type CalcFn = 'times' | 'ref' | 'text';

export interface CalcForm {
  fn: CalcFn;
  a: string;
  b: string;
  text: string;
}

const OPERAND = String.raw`(var\(\s*--[\w-]+\s*\)|-?\d*\.?\d+(?:rem|px|em|%|ms|s)?)`;
const TIMES = new RegExp(`^calc\\(\\s*${OPERAND}\\s*\\*\\s*${OPERAND}\\s*\\)$`);
const REF = /^var\(\s*(--[\w-]+)\s*\)$/;

const bare = (operand: string) => operand.match(/--[\w-]+/)?.[0] ?? operand;
const css = (operand: string) =>
  operand.startsWith('--') ? `var(${operand})` : operand;

export function parseCalc(value: string): CalcForm {
  const text = value.replace(/\s+/g, ' ').trim();
  const times = text.match(TIMES);
  if (times) return { fn: 'times', a: bare(times[1]), b: bare(times[2]), text };
  const only = text.match(REF);
  if (only) return { fn: 'ref', a: only[1], b: '1', text };
  return { fn: 'text', a: '1rem', b: '1', text };
}

export function composeCalc({ fn, a, b, text }: CalcForm): string {
  if (fn === 'text') return text;
  if (fn === 'ref') return css(a);
  return `calc(${css(a)} * ${css(b)})`;
}

/** Lo configurado, en corto: «--font-size-sm × --control-ratio». */
export function describeCalc(form: CalcForm): string {
  if (form.fn === 'ref') return form.a;
  if (form.fn === 'text') return form.text;
  return `${form.a} × ${form.b}`;
}
