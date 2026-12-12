import type { JSX } from 'solid-js';

type FocusHandler = JSX.FocusEventHandlerUnion<HTMLInputElement, FocusEvent>;

/** Llama el `onFocus` de la app: Solid acepta una función o `[fn, data]`. */
export function callFocus(
  handler: FocusHandler | undefined,
  event: FocusEvent & {
    currentTarget: HTMLInputElement;
    target: HTMLInputElement;
  },
) {
  if (Array.isArray(handler)) handler[0](handler[1], event);
  else if (typeof handler === 'function') handler(event);
}
