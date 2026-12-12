import { createSignal, For, Show } from 'solid-js';
import { Button, Sheet, type SheetLayerProps } from '../src';
import { setTheme, THEMES, type ThemeName, theme } from './theme';
import { COMPONENT_TOKENS, TOKENS } from './tokens';

// El tema, variable por variable: un preset carga sus valores y lo que se edita
// queda en el `style` de `:root` hasta elegir otro.
const root = document.documentElement;
const read = (name: string) =>
  getComputedStyle(root).getPropertyValue(name).trim().replace(/\s+/g, ' ');

const UNUSED = TOKENS.filter((token) => !token.used).length;

// fuera del componente: la hoja se desmonta al cerrar y esto debe seguir
const [slow, setSlow] = createSignal(false);
const [reduced, setReduced] = createSignal(false);

function Token(props: { name: string; used: boolean; fallback?: string }) {
  const [value, setValue] = createSignal(read(props.name));
  return (
    <label class="pg__token">
      <span classList={{ 'pg__token--unused': !props.used }}>
        {props.name}
        <Show when={!props.used}> · sin uso</Show>
      </span>
      <Show when={CSS.supports('color', value())}>
        <span class="pg__swatch" style={{ background: value() }} />
      </Show>
      <input
        type="text"
        value={value()}
        placeholder={props.fallback}
        onChange={(e) => {
          setValue(e.currentTarget.value);
          // vacío: vuelve al valor por defecto
          if (e.currentTarget.value)
            root.style.setProperty(props.name, e.currentTarget.value);
          else root.style.removeProperty(props.name);
        }}
      />
    </label>
  );
}

export default function ThemeSheet(props: SheetLayerProps) {
  const [filter, setFilter] = createSignal('');
  // al cargar un preset se montan de nuevo los campos, para que lo lean
  const [epoch, setEpoch] = createSignal(0);
  const load = (name: ThemeName) => {
    root.removeAttribute('style');
    setSlow(false);
    setReduced(false);
    setTheme(name);
    setEpoch(epoch() + 1);
  };
  const force = (names: string[], value: string, on: boolean) => {
    for (const name of names)
      if (on) root.style.setProperty(name, value);
      else root.style.removeProperty(name);
    setEpoch(epoch() + 1);
  };
  const matching = <T extends { name: string }>(tokens: T[]) =>
    tokens.filter((token) => token.name.includes(filter().trim()));

  return (
    <Sheet
      open={props.open}
      onClose={props.onClose}
      title="Tema"
      subtitle={`${TOKENS.length} globales (${UNUSED} sin uso) y ${COMPONENT_TOKENS.length} por componente`}
      autofocus={false}
    >
      <div class="pg__theme pg__inset">
        <div class="pg__row">
          <For each={Object.keys(THEMES) as ThemeName[]}>
            {(name) => (
              <Button
                size="sm"
                pressed={theme() === name}
                onClick={() => load(name)}
              >
                {name}
              </Button>
            )}
          </For>
        </div>
        <div class="pg__row">
          <Button
            size="sm"
            pressed={slow()}
            onClick={() => {
              setSlow(!slow());
              force(['--sheet-duration'], '3000ms', slow());
            }}
          >
            Cámara lenta
          </Button>
          <Button
            size="sm"
            pressed={reduced()}
            onClick={() => {
              setReduced(!reduced());
              force(['--sheet-duration', '--menu-duration'], '0ms', reduced());
            }}
          >
            Sin movimiento
          </Button>
        </div>
        <input
          class="pg__filter"
          type="search"
          placeholder="Filtrar: radius, surface…"
          value={filter()}
          onInput={(e) => setFilter(e.currentTarget.value)}
        />
        <For each={[epoch()]}>
          {() => (
            <>
              <strong>Globales</strong>
              <For each={matching(TOKENS)}>
                {(token) => <Token {...token} />}
              </For>
              <strong>Por componente</strong>
              <For each={matching(COMPONENT_TOKENS)}>
                {(token) => <Token {...token} />}
              </For>
            </>
          )}
        </For>
      </div>
    </Sheet>
  );
}
