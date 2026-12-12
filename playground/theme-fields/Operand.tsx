// Uno de los dos lados de una cuenta: otra variable, o un número con su unidad.
import { Show } from 'solid-js';
import { FieldInput, FieldRow, SelectRow } from '../../src';

const NUMBER = 'numero';
const UNITS = ['', 'rem', 'px', 'em'];

export default function Operand(props: {
  label: string;
  value: string;
  variables: string[];
  /** Con qué arranca al pasar a número. */
  start?: string;
  onChange: (value: string) => void;
}) {
  const isVar = () => props.value.startsWith('--');
  const amount = () => String(Number.parseFloat(props.value) || 0);
  const unit = () => props.value.replace(/^-?[\d.]+/, '');

  return (
    <>
      <SelectRow
        label={props.label}
        selection="single"
        placeholder="Elegir…"
        items={[
          { id: NUMBER, title: 'Número' },
          ...props.variables.map((id) => ({ id, title: id })),
        ]}
        value={[isVar() ? props.value : NUMBER]}
        onChange={([id]) =>
          id && props.onChange(id === NUMBER ? (props.start ?? '1') : id)
        }
      />
      <Show when={!isVar()}>
        <FieldRow label={`Número`} as="div">
          <FieldInput
            type="number"
            step="any"
            aria-label={`${props.label}: número`}
            value={amount()}
            onChange={(e) =>
              props.onChange(`${e.currentTarget.value || 0}${unit()}`)
            }
          />
          <select
            class="pg__unit"
            aria-label={`${props.label}: unidad`}
            onChange={(e) =>
              props.onChange(`${amount()}${e.currentTarget.value}`)
            }
          >
            {UNITS.map((option) => (
              <option value={option} selected={unit() === option}>
                {option || '—'}
              </option>
            ))}
          </select>
        </FieldRow>
      </Show>
    </>
  );
}
