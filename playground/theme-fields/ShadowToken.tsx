// Una sombra: la fila muestra cómo está armada y abre su hoja.
import { FieldRow, useOverlay } from '../../src';
import ShadowSheet from './ShadowSheet';

export default function ShadowToken(props: {
  name: string;
  value: string;
  hint: string;
  use?: string;
  users: string[];
  onChange: (css: string) => void;
}) {
  const overlay = useOverlay();

  return (
    <FieldRow
      label={props.name}
      as="button"
      hint={props.hint}
      valueText={props.value}
      onClick={() =>
        overlay.sheet(ShadowSheet, {
          name: props.name,
          value: props.value,
          use: props.use,
          users: props.users,
          onChange: props.onChange,
        })
      }
    >
      <span class="pg__swatch" style={{ 'box-shadow': `var(${props.name})` }} />
    </FieldRow>
  );
}
