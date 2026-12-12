import { createSignal, For, Show } from 'solid-js';
import { BottomSheet, Button, type SheetLayerProps } from '../src';
import { setTheme, THEMES, type ThemeName, theme } from './theme';
import { TOKENS } from './tokens';

// El tema, variable por variable: un preset carga sus valores y lo que se edita
// queda en el `style` de `:root` hasta elegir otro.
const root = document.documentElement;
const read = (name: string) =>
  getComputedStyle(root).getPropertyValue(name).trim().replace(/\s+/g, ' ');

const UNUSED = TOKENS.filter((token) => !token.used).length;

// fuera del componente: la hoja se desmonta al cerrar y esto debe seguir
const [slow, setSlow] = createSignal(false);
const [reduced, setReduced] = createSignal(false);

function Token(props: { name: string; used: boolean }) {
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
        onChange={(e) => {
          setValue(e.currentTarget.value);
          root.style.setProperty(props.name, e.currentTarget.value);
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
  const shown = () =>
    TOKENS.filter((token) => token.name.includes(filter().trim()));

  return (
    <BottomSheet
      open={props.open}
      onClose={props.onClose}
      title="Tema"
      subtitle={`${TOKENS.length} variables, ${UNUSED} sin uso en la lib`}
      autofocus={false}
    >
      <div class="pg__theme">
        <div class="pg__row">
          <For each={Object.keys(THEMES) as ThemeName[]}>
            {(name) => (
              <Button
                size="sm"
                active={theme() === name}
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
            active={slow()}
            onClick={() => {
              setSlow(!slow());
              force(['--sheet-duration'], '3000ms', slow());
            }}
          >
            Cámara lenta
          </Button>
          <Button
            size="sm"
            active={reduced()}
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
          {() => <For each={shown()}>{(token) => <Token {...token} />}</For>}
        </For>
      </div>
    </BottomSheet>
  );
}
