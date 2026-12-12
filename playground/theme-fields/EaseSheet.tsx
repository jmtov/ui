// Una curva de movimiento, en su propia hoja, con una prueba al pie.
import { createSignal, For } from 'solid-js';
import {
  Button,
  FieldInput,
  FieldRow,
  Group,
  SelectRow,
  Sheet,
  type SheetLayerProps,
} from '../../src';
import EaseCurve from './EaseCurve';
import { composeEase, type Points, PRESETS, parseEase } from './ease.utils';
import UsageNote from './UsageNote';

export type EaseSheetProps = SheetLayerProps<void> & {
  name: string;
  value: string;
  use?: string;
  users: string[];
  onChange: (css: string) => void;
};

const POINTS = ['x1', 'y1', 'x2', 'y2'];

export default function EaseSheet(props: EaseSheetProps) {
  const [points, setPoints] = createSignal<Points>(
    parseEase(props.value) ?? PRESETS.ease,
  );
  const [moved, setMoved] = createSignal(false);
  const set = (next: Points) => {
    setPoints(next);
    props.onChange(composeEase(next));
  };
  const preset = () =>
    Object.keys(PRESETS).filter(
      (name) => composeEase(PRESETS[name]) === composeEase(points()),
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
          <SelectRow
            label="Conocida"
            selection="single"
            placeholder="A medida"
            items={Object.keys(PRESETS).map((id) => ({ id, title: id }))}
            value={preset()}
            onChange={([id]) => id && set(PRESETS[id])}
          />
          <For each={POINTS}>
            {(label, index) => (
              <FieldRow label={label}>
                <FieldInput
                  type="number"
                  step="0.01"
                  value={points()[index()]}
                  onChange={(e) => {
                    const next: Points = [...points()];
                    next[index()] = e.currentTarget.valueAsNumber || 0;
                    set(next);
                  }}
                />
              </FieldRow>
            )}
          </For>
        </Group>
        <EaseCurve points={points()} large />
        <div class="pg__track">
          <span
            class="pg__dot"
            classList={{ 'pg__dot--end': moved() }}
            style={{ 'transition-timing-function': composeEase(points()) }}
          />
        </div>
        <Button onClick={() => setMoved(!moved())}>Probar</Button>
        <UsageNote users={props.users} />
      </div>
    </Sheet>
  );
}
