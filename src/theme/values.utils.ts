import type { Unit, Value, VarName } from './theme.types';

const amount = (unit: Unit) => (value: number) =>
  ({ kind: 'amount', amount: value, unit }) as const;

export const rem = amount('rem');
export const px = amount('px');
export const em = amount('em');
export const ms = amount('ms');
export const percent = amount('%');
export const num = amount('');

export const ref = (base: VarName): Value => ({ kind: 'ref', base });
export const times = (base: VarName, factor: number | VarName): Value => ({
  kind: 'times',
  base,
  factor,
});
export const scaled = (value: number, unit: Unit, base: VarName): Value => ({
  kind: 'scaled',
  amount: value,
  unit,
  base,
});
export const fade = (color: VarName, value: number): Value => ({
  kind: 'fade',
  color,
  percent: value,
});
export const mix = (
  color: VarName,
  value: number,
  into: VarName | 'transparent',
): Value => ({
  kind: 'mix',
  color,
  percent: value,
  into,
});
export const raw = (css: string): Value => ({ kind: 'raw', css });
export const palette: Value = { kind: 'palette' };

/** El CSS de un valor; vacío si lo pone el tema. */
export function render(value: Value): string {
  switch (value.kind) {
    case 'amount':
      return `${value.amount}${value.unit}`;
    case 'ref':
      return `var(${value.base})`;
    case 'times': {
      const factor =
        typeof value.factor === 'number'
          ? value.factor
          : `var(${value.factor})`;
      return `calc(var(${value.base}) * ${factor})`;
    }
    case 'scaled':
      return `calc(${value.amount}${value.unit} * var(${value.base}))`;
    case 'fade':
      return `color-mix(in srgb, var(${value.color}), transparent ${100 - value.percent}%)`;
    case 'mix': {
      const into =
        value.into === 'transparent' ? value.into : `var(${value.into})`;
      return `color-mix(in srgb, var(${value.color}) ${value.percent}%, ${into})`;
    }
    case 'raw':
      return value.css;
    case 'palette':
      return '';
  }
}
