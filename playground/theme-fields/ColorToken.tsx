// Un color derivado: la fila dice cómo está armado y abre su hoja.
import { FieldRow, useOverlay } from '../../src';
import ColorSheet from './ColorSheet';
import { describeColor, parseColor } from './colorForm.utils';

export default function ColorToken(props: {
  name: string;
  value: string;
  hint: string;
  use?: string;
  users: string[];
  colors: string[];
  onChange: (css: string) => void;
}) {
  const overlay = useOverlay();

  return (
    <FieldRow
      label={props.name}
      as="button"
      hint={props.hint}
      valueText={describeColor(parseColor(props.value))}
      onClick={() =>
        overlay.sheet(ColorSheet, {
          name: props.name,
          value: props.value,
          use: props.use,
          users: props.users,
          colors: props.colors,
          onChange: props.onChange,
        })
      }
    >
      <span
        class="pg__swatch"
        style={{ background: `var(${props.name}, ${props.value})` }}
      />
    </FieldRow>
  );
}
