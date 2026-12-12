// Una sombra, en su propia hoja: cada cambio se ve al momento.
import { createSignal, For, Show } from 'solid-js';
import {
  FieldInput,
  FieldRow,
  Group,
  SegmentedRow,
  Sheet,
  type SheetLayerProps,
  TextRow,
} from '../../src';
import {
  alphaOf,
  composeShadow,
  parseShadow,
  type Shadow,
  type ShadowForm,
  withAlpha,
} from './shadowForm.utils';
import UsageNote from './UsageNote';

export type ShadowSheetProps = SheetLayerProps<void> & {
  name: string;
  value: string;
  use?: string;
  users: string[];
  onChange: (css: string) => void;
};

const FUNCTIONS: { id: ShadowForm['fn']; name: string }[] = [
  { id: 'shadow', name: 'Sombra' },
  { id: 'text', name: 'Texto' },
];

const FIELDS: { key: keyof Shadow; label: string }[] = [
  { key: 'x', label: 'Horizontal' },
  { key: 'y', label: 'Vertical' },
  { key: 'blur', label: 'Difuminado' },
  { key: 'spread', label: 'Extensión' },
  { key: 'color', label: 'Color' },
];

export default function ShadowSheet(props: ShadowSheetProps) {
  const [form, setForm] = createSignal(parseShadow(props.value));
  const set = (change: Partial<ShadowForm>) => {
    const next = { ...form(), ...change };
    // al pasar a texto, se parte de lo que había
    if (change.fn === 'text') next.text = composeShadow(form());
    setForm(next);
    props.onChange(composeShadow(next));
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
          <SegmentedRow
            label="Función"
            options={FUNCTIONS}
            value={form().fn}
            onChange={(fn) => set({ fn })}
          />
          <Show
            when={form().fn === 'shadow'}
            fallback={
              <TextRow
                label="CSS"
                value={form().text}
                onInput={(text) => set({ text })}
              />
            }
          >
            <For each={FIELDS}>
              {(field) => (
                <FieldRow label={field.label}>
                  <FieldInput
                    value={form()[field.key]}
                    onChange={(e) =>
                      set({ [field.key]: e.currentTarget.value })
                    }
                  />
                </FieldRow>
              )}
            </For>
            <Show when={alphaOf(form().color) !== undefined}>
              <FieldRow label="Opacidad %">
                <FieldInput
                  type="number"
                  min="0"
                  max="100"
                  value={alphaOf(form().color)}
                  onInput={(e) =>
                    set({
                      color: withAlpha(form().color, e.currentTarget.value),
                    })
                  }
                />
              </FieldRow>
            </Show>
          </Show>
          <FieldRow label="Resultado" as="div">
            <span
              class="pg__swatch"
              style={{ 'box-shadow': `var(${props.name})` }}
            />
          </FieldRow>
        </Group>
        <UsageNote users={props.users} />
      </div>
    </Sheet>
  );
}
