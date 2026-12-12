// Una medida que sale de otras, en su propia hoja: cada cambio se ve al momento.
import { createSignal, Match, Switch } from 'solid-js';
import {
  Group,
  SegmentedRow,
  Sheet,
  type SheetLayerProps,
  TextRow,
} from '../../src';
import {
  type CalcFn,
  type CalcForm,
  composeCalc,
  parseCalc,
} from './calcForm.utils';
import Operand from './Operand';
import UsageNote from './UsageNote';

export type CalcSheetProps = SheetLayerProps<void> & {
  name: string;
  value: string;
  use?: string;
  users: string[];
  /** Las variables de las que puede partir. */
  variables: string[];
  onChange: (css: string) => void;
};

const FUNCTIONS: { id: CalcFn; name: string }[] = [
  { id: 'times', name: 'Producto' },
  { id: 'ref', name: 'Variable' },
  { id: 'text', name: 'Texto' },
];

export default function CalcSheet(props: CalcSheetProps) {
  const [form, setForm] = createSignal(parseCalc(props.value));
  const set = (change: Partial<CalcForm>) => {
    const next = { ...form(), ...change };
    // al pasar a texto, se parte de lo que había
    if (change.fn === 'text') next.text = composeCalc(form());
    setForm(next);
    props.onChange(composeCalc(next));
  };
  const variables = () => props.variables.filter((v) => v !== props.name);

  return (
    <Sheet
      open={props.open}
      onClose={() => props.onClose()}
      title={props.name}
      autofocus={false}
    >
      <div class="pg__inset pg__long">
        <Group hint={props.use}>
          <SegmentedRow
            label="Función"
            options={FUNCTIONS}
            value={form().fn}
            onChange={(fn) => set({ fn })}
          />
          <Switch>
            <Match when={form().fn === 'times'}>
              <Operand
                label="Valor"
                start="1rem"
                value={form().a}
                variables={variables()}
                onChange={(a) => set({ a })}
              />
              <Operand
                label="Por"
                value={form().b}
                variables={variables()}
                onChange={(b) => set({ b })}
              />
            </Match>
            <Match when={form().fn === 'ref'}>
              <Operand
                label="Variable"
                start="1rem"
                value={form().a}
                variables={variables()}
                onChange={(a) => set({ a })}
              />
            </Match>
            <Match when={form().fn === 'text'}>
              <TextRow
                label="CSS"
                value={form().text}
                onInput={(text) => set({ text })}
              />
            </Match>
          </Switch>
        </Group>
        <UsageNote users={props.users} />
      </div>
    </Sheet>
  );
}
