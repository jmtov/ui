// Una curva: la fila la dibuja y abre su hoja.
import { FieldRow, useOverlay } from '../../src';
import EaseCurve from './EaseCurve';
import EaseSheet from './EaseSheet';
import { PRESETS, parseEase } from './ease.utils';

export default function EaseToken(props: {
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
        overlay.sheet(EaseSheet, {
          name: props.name,
          value: props.value,
          use: props.use,
          users: props.users,
          onChange: props.onChange,
        })
      }
    >
      <span class="pg__result">
        <EaseCurve points={parseEase(props.value) ?? PRESETS.linear} />
      </span>
    </FieldRow>
  );
}
