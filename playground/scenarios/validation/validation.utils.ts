import {
  DESCRIPTION_MAX,
  QUANTITY_RANGE,
  REQUIRED,
  TOO_LONG,
  URL_INVALID,
} from './validation.constants';
import type { FormErrors, FormValues } from './validation.types';

/** Vacío: sin texto, sin elegir, sin archivo, o un interruptor o casilla apagados. */
function isEmpty(value: unknown): boolean {
  if (value === undefined || value === null) return true;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'string') return value.trim() === '';
  if (typeof value === 'boolean') return !value;
  return false; // número (0 incluido) u objeto (el archivo)
}

/** Una URL absoluta de http o https. */
export function isUrl(text: string): boolean {
  try {
    const url = new URL(text.trim());
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

/** Un entero de 1 a 99. */
export function isQuantity(text: string): boolean {
  const n = Number(text);
  return Number.isInteger(n) && n >= 1 && n <= 99;
}

/** Todos los campos son obligatorios; después, los formatos de los que lo piden. */
export function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  for (const key of Object.keys(REQUIRED) as (keyof FormValues)[]) {
    if (isEmpty(values[key])) errors[key] = REQUIRED[key];
  }
  if (!errors.description && values.description.length > DESCRIPTION_MAX) {
    errors.description = TOO_LONG;
  }
  if (!errors.quantity && !isQuantity(values.quantity)) {
    errors.quantity = QUANTITY_RANGE;
  }
  if (!errors.url && !isUrl(values.url)) errors.url = URL_INVALID;
  return errors;
}

/** `2026-12-12` como «sábado, 12 de diciembre de 2026»; vacío sin fecha. */
export function dateText(iso: string): string | undefined {
  if (!iso) return undefined;
  // en UTC los dos: la fecha no se corre de día según la zona
  return new Intl.DateTimeFormat('es', {
    dateStyle: 'full',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`));
}

/** «2 de 4 elegidos»; vacío sin ninguno. */
export function countText(picked: number, total: number): string | undefined {
  return picked ? `${picked} de ${total} elegidos` : undefined;
}
