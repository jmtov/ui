import { createSignal, For, Show } from 'solid-js';
import { Button, Group, Sheet, type SheetLayerProps } from '../src';
import type { VarName } from '../src/theme/theme.types';
import { SECTIONS } from '../src/theme/tokens';
import { setTheme, THEMES, type ThemeName, theme } from './theme';
import ComponentGroup from './theme-fields/ComponentGroup';
import SchemaToken from './theme-fields/SchemaToken';
import { COMPONENTS } from './theme-fields/usage';
import { TOKENS } from './tokens';

// El tema, variable por variable: un preset carga sus valores y lo que se edita
// queda en el `style` de `:root` hasta elegir otro.
const root = document.documentElement;
const OWN = COMPONENTS.reduce((n, c) => n + Object.keys(c.tokens).length, 0);

// fuera del componente: la hoja se desmonta al cerrar y esto debe seguir
const [slow, setSlow] = createSignal(false);
const [reduced, setReduced] = createSignal(false);

// desde este ancho, al costado; en el celular, abajo
const WIDE = 900;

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
  const found = <T,>(tokens: Record<string, T>) =>
    Object.entries(tokens).filter(([name]) => name.includes(filter().trim()));

  return (
    <Sheet
      open={props.open}
      onClose={props.onClose}
      title="Tema"
      // no bloquea: se puede seguir usando la página mientras se ajusta
      modal={false}
      side={window.innerWidth >= WIDE ? 'right' : 'bottom'}
      subtitle={`${TOKENS.length} globales y ${OWN} por componente`}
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
              <For each={SECTIONS}>
                {(section) => (
                  <Show when={found(section.tokens).length > 0}>
                    <Group title={section.title} hint={section.note}>
                      <For each={found(section.tokens)}>
                        {([name, token]) => (
                          <SchemaToken name={name as VarName} token={token} />
                        )}
                      </For>
                    </Group>
                  </Show>
                )}
              </For>
              <div class="pg__component">
                <strong>Por componente</strong>
                <For each={COMPONENTS}>
                  {(component) => (
                    <ComponentGroup
                      component={component}
                      filter={filter().trim()}
                    />
                  )}
                </For>
              </div>
            </>
          )}
        </For>
      </div>
    </Sheet>
  );
}
