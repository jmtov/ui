// Una variable global: el control sale de cómo se declaró en theme/tokens.ts.
import {
  createEffect,
  createSignal,
  createUniqueId,
  For,
  Match,
  onCleanup,
  Show,
  Switch,
} from 'solid-js';
import { FieldInput, FieldRow, TextRow } from '../../src';
import { durationMs } from '../../src/overlay/durationMs.utils';
import type { Token, Unit, VarName } from '../../src/theme/theme.types';
import { SECTIONS } from '../../src/theme/tokens';
import { render } from '../../src/theme/values.utils';
import CalcToken from './CalcToken';
import ColorToken from './ColorToken';
import { parseCalc } from './calcForm.utils';
import { changed, version } from './changes.store';
import { toHex } from './color.utils';
import EaseToken from './EaseToken';
import { parseEase } from './ease.utils';
import GutterToken from './GutterToken';
import { parseGutter } from './gutterForm.utils';
import { kindOf } from './kind.utils';
import ShadowToken from './ShadowToken';
import { editable, usageText } from './schema.utils';
import { specifiedValue } from './specified.utils';
import { USERS } from './usage';

const UNITS: Partial<Record<Unit, Unit[]>> = {
  rem: ['rem', 'px', 'em'],
  px: ['px', 'rem', 'em'],
  em: ['em', 'rem', 'px'],
  ms: ['ms', 's'],
  s: ['s', 'ms'],
};

const isColor = (name: string, token: Token) =>
  kindOf(name, render(token.value)) === 'color';

// todas las que son un color: de ellas puede partir otra
const COLORS = SECTIONS.flatMap((section) =>
  Object.entries(section.tokens)
    .filter(([name, token]) => isColor(name, token))
    .map(([name]) => name),
);

// de las que puede salir una medida
const MEASURES = SECTIONS.flatMap((section) =>
  Object.entries(section.tokens)
    .filter(([name, token]) => !isColor(name, token))
    .map(([name]) => name),
);

// cuánto mide en px lo que sale de una cuenta
function pixels(name: string) {
  const probe = document.body.appendChild(document.createElement('div'));
  // --gutter son dos valores (un lado y otro): como ancho no vale
  const gutter = name === '--gutter';
  probe.style.cssText = `position:absolute;visibility:hidden;${gutter ? 'padding-inline' : 'width'}:var(${name})`;
  const width = gutter
    ? Number.parseFloat(getComputedStyle(probe).paddingLeft)
    : probe.getBoundingClientRect().width;
  probe.remove();
  return width;
}

export default function SchemaToken(props: {
  name: VarName;
  token: Token;
  /** Variable de un componente sin valor en `:root`: el de su CSS. */
  own?: { component: string; fallback: string };
}) {
  const id = createUniqueId();
  const [css, setCss] = createSignal(
    specifiedValue(props.name) ||
      (props.own?.fallback ?? render(props.token.value)),
  );
  const [size, setSize] = createSignal<string>();
  const field = () => editable(props.token.value, css());
  const users = () =>
    props.own ? [props.own.component] : (USERS.get(props.name) ?? []);
  const hint = () =>
    [props.token.use, props.own ? '' : usageText(USERS.get(props.name))]
      .filter(Boolean)
      .join(' · ');

  function write(value: string) {
    setCss(value);
    const { style } = document.documentElement;
    if (value) style.setProperty(props.name, value);
    else style.removeProperty(props.name);
    changed();
  }

  const measured = () =>
    ['times', 'scaled'].includes(props.token.value.kind) ||
    /^--font-size|^--title-size|^--gutter$/.test(props.name);
  createEffect(() => {
    version();
    if (!measured()) return;
    const frame = requestAnimationFrame(() => {
      const time = /duration/.test(props.name);
      const result = time ? durationMs(props.name, 0) : pixels(props.name);
      setSize(
        result
          ? `${Math.round(result * 10) / 10} ${time ? 'ms' : 'px'}`
          : undefined,
      );
    });
    onCleanup(() => cancelAnimationFrame(frame));
  });

  return (
    <Switch
      fallback={
        <TextRow
          label={props.name}
          value={css()}
          hint={hint()}
          valueText={size()}
          onInput={write}
        />
      }
    >
      <Match when={props.token.value.kind === 'palette'}>
        <FieldRow label={props.name} as="div" labelFor={id} hint={hint()}>
          <FieldInput
            aria-label={`${props.name}: valor`}
            value={css()}
            onChange={(e) => write(e.currentTarget.value)}
          />
          <input
            id={id}
            class="pg__color"
            type="color"
            value={toHex(css() || `var(${props.name})`)}
            onInput={(e) => write(e.currentTarget.value)}
          />
        </FieldRow>
      </Match>
      {/* la forma no depende de un valor que el propio cambio vuelve a pedir */}
      <Match when={props.name === '--gutter' && parseGutter(css())}>
        {(form) => (
          <GutterToken
            name={props.name}
            form={form()}
            size={size()}
            hint={hint()}
            use={props.token.use}
            users={users()}
            variables={MEASURES}
            onChange={write}
          />
        )}
      </Match>
      <Match when={parseEase(css()) !== null}>
        <EaseToken
          name={props.name}
          value={css()}
          hint={hint()}
          use={props.token.use}
          users={users()}
          onChange={write}
        />
      </Match>
      <Match when={props.name.startsWith('--shadow')}>
        <ShadowToken
          name={props.name}
          value={css()}
          hint={hint()}
          use={props.token.use}
          users={users()}
          onChange={write}
        />
      </Match>
      <Match when={isColor(props.name, props.token)}>
        <ColorToken
          name={props.name}
          value={css()}
          hint={hint()}
          use={props.token.use}
          users={users()}
          colors={COLORS}
          onChange={write}
        />
      </Match>
      {/* lo que no se edita con un solo número y es una cuenta */}
      <Match when={field() === null && parseCalc(css()).fn !== 'text'}>
        <CalcToken
          name={props.name}
          value={css()}
          size={size()}
          hint={hint()}
          use={props.token.use}
          users={users()}
          variables={MEASURES}
          onChange={write}
        />
      </Match>
      {/* la condición no depende del número: el campo no se vuelve a montar */}
      <Match when={field() !== null}>
        <FieldRow
          label={props.name}
          as="div"
          labelFor={id}
          hint={hint()}
          valueText={size()}
        >
          <FieldInput
            id={id}
            type="number"
            step={props.token.step ?? 'any'}
            value={field()?.amount}
            onInput={(e) => {
              const next = e.currentTarget.valueAsNumber;
              const current = field();
              if (current && !Number.isNaN(next)) write(current.build(next));
            }}
          />
          <Show when={UNITS[field()?.unit ?? '']}>
            {(units) => (
              <select
                class="pg__unit"
                aria-label={`${props.name}: unidad`}
                onChange={(e) => {
                  const current = field();
                  if (current)
                    write(
                      current.build(
                        current.amount,
                        e.currentTarget.value as Unit,
                      ),
                    );
                }}
              >
                <For each={units()}>
                  {(unit) => (
                    <option value={unit} selected={field()?.unit === unit}>
                      {unit}
                    </option>
                  )}
                </For>
              </select>
            )}
          </Show>
          <Show when={field()?.suffix}>
            <span class="pg__muted">{field()?.suffix}</span>
          </Show>
        </FieldRow>
      </Match>
    </Switch>
  );
}
