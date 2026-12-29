// Campo de dinero sin decimales: separa los miles mientras se escribe.
import { splitProps } from 'solid-js';
import FieldInput from '../FieldInput/FieldInput';
import type { MoneyInputProps } from './MoneyInput.types';
import { caretAfter, groupDigits } from './MoneyInput.utils';

export default function MoneyInput(props: MoneyInputProps) {
  const [local, rest] = splitProps(props, ['value', 'onInput', 'separator']);
  // solo se le da formato a una cifra pelada; un texto ya escrito no se toca
  const shown = () =>
    /^\d+$/.test(local.value)
      ? groupDigits(local.value, local.separator)
      : local.value;

  return (
    <FieldInput
      autocomplete="off"
      {...rest}
      type="text"
      inputmode="numeric"
      value={shown()}
      onInput={(event) => {
        const input = event.currentTarget;
        const before = input.value.slice(0, input.selectionStart ?? undefined);
        const next = groupDigits(input.value, local.separator);
        const caret = caretAfter(next, before.replace(/\D/g, '').length);
        input.value = next;
        input.setSelectionRange(caret, caret);
        local.onInput(next);
      }}
    />
  );
}
