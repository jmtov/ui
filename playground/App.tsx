import { createSignal, For, type JSX } from 'solid-js';
import { Button, useOverlay } from '../src';
import { log } from './log';
import Components from './scenarios/components';
import Confirms from './scenarios/confirms';
import Fields from './scenarios/fields';
import Menus from './scenarios/menus';
import Pieces from './scenarios/pieces';
import Rows from './scenarios/rows';
import Selects from './scenarios/selects';
import Sheets from './scenarios/sheets';
import Validation from './scenarios/validation/Validation';
import ThemeSheet from './ThemeSheet';
import { theme } from './theme';

// Páginas que solo existen en esta máquina (ver .gitignore): si no están, no
// aparecen.
const local = import.meta.glob<() => JSX.Element>(
  './scenarios/forms/index.tsx',
  { eager: true, import: 'default' },
);

const PAGES: Record<string, () => JSX.Element> = {
  componentes: Components,
  sheets: Sheets,
  menús: Menus,
  confirmaciones: Confirms,
  campos: Fields,
  piezas: Pieces,
  filas: Rows,
  selectores: Selects,
  validacion: Validation,
  ...Object.fromEntries(
    Object.values(local).map((page) => ['formularios', page]),
  ),
};

const fromHash = () => {
  const name = decodeURIComponent(window.location.hash.slice(1));
  return name in PAGES ? name : 'componentes';
};

export default function App() {
  const [page, setPage] = createSignal(fromHash());
  const overlay = useOverlay();
  window.addEventListener('hashchange', () => setPage(fromHash()));
  return (
    <div class="pg">
      <h1>@enrique/ui · playground</h1>
      <p class="pg__muted">
        Compila directo desde src/. Los cambios se ven al guardar.
      </p>

      <div class="pg__nav">
        <Button size="sm" onClick={() => overlay.sheet(ThemeSheet, {})}>
          Tema: {theme()}…
        </Button>
      </div>

      <nav class="pg__nav">
        <For each={Object.keys(PAGES)}>
          {(name) => (
            <Button
              size="sm"
              pressed={page() === name}
              onClick={() => {
                window.location.hash = encodeURIComponent(name);
              }}
            >
              {name}
            </Button>
          )}
        </For>
      </nav>

      {PAGES[page()]?.()}

      <h2 class="pg__heading">Bitácora</h2>
      <ul class="pg__log">
        <For each={log()}>{(line) => <li>{line}</li>}</For>
      </ul>
    </div>
  );
}
