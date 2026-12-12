import { createSignal } from 'solid-js';
import { createStore } from 'solid-js/store';
import { logLine } from '../../log';
import { EMPTY } from './validation.constants';
import type { FormValues } from './validation.types';
import { validate } from './validation.utils';

/** Los errores salen al validar y después siguen a lo que se escribe. */
export function useValidationForm() {
  const [values, setValues] = createStore<FormValues>({ ...EMPTY });
  const [submitted, setSubmitted] = createSignal(false);

  const errorOf = (key: keyof FormValues) =>
    submitted() ? validate(values)[key] : undefined;

  const submit = () => {
    setSubmitted(true);
    const count = Object.keys(validate(values)).length;
    logLine(count ? `faltan ${count} campos` : 'formulario completo');
  };
  const load = (next: FormValues) => setValues({ ...next });
  const reset = () => {
    setSubmitted(false);
    load(EMPTY);
  };

  return { values, setValues, errorOf, submit, load, reset };
}
