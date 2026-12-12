// Un color derivado, en su propia hoja: cada cambio se ve al momento.
import { createSignal, Match, Switch } from 'solid-js';
import {
  FieldInput,
  FieldRow,
  Group,
  SegmentedRow,
  SelectRow,
  Sheet,
  type SheetLayerProps,
  TextRow,
} from '../../src';
import {
  type ColorFn,
  type ColorForm,
  composeColor,
  parseColor,
} from './colorForm.utils';
import UsageNote from './UsageNote';

export type ColorSheetProps = SheetLayerProps<void> & {
  name: string;
  value: string;
  /** Para qué sirve. */
  use?: string;
  /** Los componentes que la usan. */
  users: string[];
  /** Las variables de color de las que puede partir. */
  colors: string[];
  onChange: (css: string) => void;
};

const FUNCTIONS: { id: ColorFn; name: string }[] = [
  { id: 'mix', name: 'Mezcla' },
  { id: 'ref', name: 'Variable' },
  { id: 'text', name: 'Texto' },
];

export default function ColorSheet(props: ColorSheetProps) {
  const [form, setForm] = createSignal(parseColor(props.value));
  const set = (change: Partial<ColorForm>) => {
    const next = { ...form(), ...change };
    // al pasar a texto, se parte de lo que había
    if (change.fn === 'text') next.text = composeColor(form());
    setForm(next);
    props.onChange(composeColor(next));
  };
  const items = () =>
    [...props.colors.filter((c) => c !== props.name), 'transparent'].map(
      (id) => ({ id, title: id }),
    );

  const Color = (p: { label: string; value: string; key: 'a' | 'b' }) => (
    <SelectRow
      label={p.label}
      selection="single"
      placeholder="Elegir…"
      items={items()}
      value={[p.value]}
      onChange={([id]) => id && set({ [p.key]: id })}
    />
  );
  const Percent = (p: { label: string; value: string; key: 'pa' | 'pb' }) => (
    <FieldRow label={p.label}>
      <FieldInput
        type="number"
        min="0"
        max="100"
        step="1"
        placeholder="el resto"
        value={p.value}
        onInput={(e) => set({ [p.key]: e.currentTarget.value })}
      />
    </FieldRow>
  );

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
            <Match when={form().fn === 'mix'}>
              <Color label="Color 1" value={form().a} key="a" />
              <Percent label="% del 1" value={form().pa} key="pa" />
              <Color label="Color 2" value={form().b} key="b" />
              <Percent label="% del 2" value={form().pb} key="pb" />
            </Match>
            <Match when={form().fn === 'ref'}>
              <Color label="Color" value={form().a} key="a" />
            </Match>
            <Match when={form().fn === 'text'}>
              <TextRow
                label="CSS"
                value={form().text}
                onInput={(text) => set({ text })}
              />
            </Match>
          </Switch>
          <FieldRow label="Resultado" as="div">
            <span
              class="pg__swatch"
              style={{ background: `var(${props.name})` }}
            />
          </FieldRow>
        </Group>
        <UsageNote users={props.users} />
      </div>
    </Sheet>
  );
}
