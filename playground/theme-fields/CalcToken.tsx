// Una medida derivada: la fila dice de dónde sale y cuánto da, y abre su hoja.
import { FieldRow, useOverlay } from '../../src';
import CalcSheet from './CalcSheet';
import { describeCalc, parseCalc } from './calcForm.utils';

export default function CalcToken(props: {
  name: string;
  value: string;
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
      valueText={describeCalc(parseCalc(props.value))}
      onClick={() =>
        overlay.sheet(CalcSheet, {
          name: props.name,
          value: props.value,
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
