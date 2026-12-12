// El margen lateral, en su propia hoja: cada cambio se ve al momento.
import { createSignal } from 'solid-js';
import { Group, Sheet, type SheetLayerProps, SwitchRow } from '../../src';
import { composeGutter, type GutterForm } from './gutterForm.utils';
import Operand from './Operand';
import UsageNote from './UsageNote';

export type GutterSheetProps = SheetLayerProps<void> & {
  name: string;
  form: GutterForm;
  use?: string;
  users: string[];
  /** Las variables de las que puede partir. */
  variables: string[];
  onChange: (css: string) => void;
};

export default function GutterSheet(props: GutterSheetProps) {
  const [form, setForm] = createSignal(props.form);
  const set = (change: Partial<GutterForm>) => {
    const next = { ...form(), ...change };
    setForm(next);
    props.onChange(composeGutter(next));
  };

  return (
    <Sheet
      open={props.open}
      onClose={() => props.onClose()}
      title={props.name}
      autofocus={false}
    >
      <div class="pg__inset pg__long">
        <Group hint={props.use}>
          <Operand
            label="Margen"
            value={form().amount}
            variables={props.variables.filter((v) => v !== props.name)}
            onChange={(amount) => set({ amount })}
          />
          <SwitchRow
            label="Respetar la zona segura"
            hint="En un teléfono apaisado, deja libre el notch."
            checked={form().safe}
            onChange={(safe) => set({ safe })}
          />
        </Group>
        <UsageNote users={props.users} />
      </div>
    </Sheet>
  );
}
