// Fila con etiqueta y campo de dinero.
import { splitProps } from 'solid-js';
import MoneyInput from '../../controls/MoneyInput/MoneyInput';
import FieldRow from '../FieldRow/FieldRow';
import { useSelectOnFocus } from '../TextRow/TextRow.hooks';
import { callFocus } from '../TextRow/TextRow.utils';
import type { MoneyRowProps } from './MoneyRow.types';

export default function MoneyRow(props: MoneyRowProps) {
  const [local, rest] = splitProps(props, [
    'label',
    'icon',
    'selectOnFocus',
    'onFocus',
    'class',
    'error',
    'hint',
    'valueText',
  ]);

  const selection = useSelectOnFocus(() => local.selectOnFocus);

  return (
    <FieldRow
      label={local.label}
      icon={local.icon}
      class={local.class}
      error={local.error}
      hint={local.hint}
      valueText={local.valueText}
    >
      <MoneyInput
        {...rest}
        aria-invalid={local.error ? 'true' : undefined}
        on:mousedown={selection.onMouseDown}
        on:mouseup={selection.onMouseUp}
        onFocus={(event) => {
          selection.select(event.currentTarget);
          callFocus(local.onFocus, event);
        }}
      />
    </FieldRow>
  );
}
