// El margen lateral: la fila dice cuánto es y abre su hoja.
import { FieldRow, useOverlay } from '../../src';
import GutterSheet from './GutterSheet';
import { describeGutter, type GutterForm } from './gutterForm.utils';

export default function GutterToken(props: {
  name: string;
  form: GutterForm;
  /** Lo que mide, ya calculado. */
  size?: string;
  hint: string;
  use?: string;
  users: string[];
  variables: string[];
  onChange: (css: string) => void;
}) {
  const overlay = useOverlay();

  return (
    <FieldRow
      label={props.name}
      as="button"
      hint={props.hint}
      valueText={describeGutter(props.form)}
      onClick={() =>
        overlay.sheet(GutterSheet, {
          name: props.name,
          form: props.form,
          use: props.use,
          users: props.users,
          variables: props.variables,
          onChange: props.onChange,
        })
      }
    >
      <span class="pg__result">{props.size}</span>
    </FieldRow>
  );
}
