// Fila con etiqueta y campo de texto. Los atributos nativos pasan al <input>.
import { splitProps } from 'solid-js';
import FieldInput from '../../controls/FieldInput/FieldInput';
import FieldRow from '../FieldRow/FieldRow';
import { useSelectOnFocus } from './TextRow.hooks';
import type { TextRowProps } from './TextRow.types';
import { callFocus } from './TextRow.utils';

export default function TextRow(props: TextRowProps) {
  const [local, rest] = splitProps(props, [
    'label',
    'icon',
    'value',
    'onInput',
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
      <FieldInput
        autocomplete="off"
        {...rest}
        aria-invalid={local.error ? 'true' : undefined}
        value={local.value}
        onInput={(event) => local.onInput(event.currentTarget.value)}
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
