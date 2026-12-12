// El valor que hay en la página, leído según cómo se declaró: de ahí sale el
// número que se edita y cómo volver a armar el CSS.
import type { Unit, Value, VarName } from '../../src/theme/theme.types';
import { render } from '../../src/theme/values.utils';

export interface Editable {
  amount: number;
  /** Solo si la unidad se puede cambiar. */
  unit?: Unit;
  /** Lo que acompaña al número: «× --font-size-base», «% de --fg». */
  suffix?: string;
  build: (amount: number, unit?: Unit) => string;
}

const N = String.raw`(-?\d*\.?\d+)`;
const VAR = String.raw`var\(\s*(--[\w-]+)\s*\)`;

const PATTERNS = {
  amount: new RegExp(`^${N}(rem|px|em|%|ms|s)?$`),
  times: new RegExp(`^calc\\(\\s*${VAR}\\s*\\*\\s*${N}\\s*\\)$`),
  scaled: new RegExp(`^calc\\(\\s*${N}(rem|px|em)\\s*\\*\\s*${VAR}\\s*\\)$`),
  fade: new RegExp(
    `^color-mix\\(\\s*in srgb,\\s*${VAR}\\s*,\\s*transparent ${N}%\\s*\\)$`,
  ),
  mix: new RegExp(
    `^color-mix\\(\\s*in srgb,\\s*${VAR} ${N}%\\s*,\\s*(?:${VAR}|transparent)\\s*\\)$`,
  ),
};

/** `null` si ya no tiene la forma declarada: se edita como texto. */
export function editable(value: Value, css: string): Editable | null {
  const text = css.replace(/\s+/g, ' ').trim();
  if (value.kind === 'amount') {
    const [, amount, written = ''] = text.match(PATTERNS.amount) ?? [];
    if (amount === undefined) return null;
    // un cero no dice en qué unidad se quiere seguir: la declarada
    const unit = Number(amount) === 0 ? value.unit : written;
    return {
      amount: Number(amount),
      unit: unit as Unit,
      build: (next, to) => `${next}${to ?? unit}`,
    };
  }
  if (value.kind === 'times' && typeof value.factor === 'number') {
    const [, base, factor] = text.match(PATTERNS.times) ?? [];
    if (!base) return null;
    return {
      amount: Number(factor),
      suffix: `× ${base}`,
      build: (next) =>
        render({ kind: 'times', base: base as VarName, factor: next }),
    };
  }
  if (value.kind === 'scaled') {
    const [, amount, unit, base] = text.match(PATTERNS.scaled) ?? [];
    if (!base) return null;
    return {
      amount: Number(amount),
      unit: unit as Unit,
      suffix: `× ${base}`,
      build: (next, to) => `calc(${next}${to ?? unit} * var(${base}))`,
    };
  }
  if (value.kind === 'fade') {
    const [, color, rest] = text.match(PATTERNS.fade) ?? [];
    if (!color) return null;
    return {
      amount: 100 - Number(rest),
      suffix: `% de ${color}`,
      build: (next) =>
        render({ kind: 'fade', color: color as VarName, percent: next }),
    };
  }
  if (value.kind === 'mix') {
    const [, color, percent, into] = text.match(PATTERNS.mix) ?? [];
    if (!color) return null;
    return {
      amount: Number(percent),
      suffix: `% de ${color}`,
      build: (next) =>
        render({
          kind: 'mix',
          color: color as VarName,
          percent: next,
          into: (into ?? 'transparent') as VarName,
        }),
    };
  }
  return null;
}

/** En la fila, solo cuántos; los nombres van en su hoja. */
export function usageText(users: string[] | undefined): string {
  const count = users?.length ?? 0;
  if (count === 0) return 'Sin uso';
  return count === 1 ? '1 uso' : `${count} usos`;
}

/** Un valor por defecto que es un número suelto se edita como tal. */
export function ownValue(fallback: string): Value | null {
  const [, amount, unit = ''] = fallback.match(PATTERNS.amount) ?? [];
  if (amount === undefined) return null;
  return { kind: 'amount', amount: Number(amount), unit: unit as Unit };
}
