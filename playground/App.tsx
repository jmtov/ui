import { createSignal, For, type JSX } from 'solid-js';
import { Button, PageTabs, useOverlay } from '../src';
import { log } from './log';
import Controls from './scenarios/controls';
import Example from './scenarios/example/ExamplePage';
import Form from './scenarios/form';
import Layers from './scenarios/layers';
import Pairing from './scenarios/pairing';
import Pieces from './scenarios/pieces';
import Rows from './scenarios/rows';
import ThemeSheet from './ThemeSheet';
import { theme } from './theme';

const PAGES: Record<string, () => JSX.Element> = {
  ejemplo: Example,
  formulario: Form,
  controles: Controls,
  filas: Rows,
  piezas: Pieces,
  capas: Layers,
  emparejar: Pairing,
};

const NAMES: Record<string, string> = {
  ejemplo: 'Página ejemplo',
  formulario: 'Formulario',
  controles: 'Controles',
  filas: 'Filas',
  piezas: 'Piezas',
  capas: 'Capas',
  emparejar: 'Emparejar',
};

const fromHash = () => {
  const name = decodeURIComponent(window.location.hash.slice(1));
  return name in PAGES ? name : 'ejemplo';
};

export default function App() {
  const [page, setPage] = createSignal(fromHash());
  const overlay = useOverlay();
  window.addEventListener('hashchange', () => setPage(fromHash()));
  return (
    <main class="pg">
      <h1>@enrique/ui · playground</h1>
      <p class="pg__muted">
        Compila directo desde src/. Los cambios se ven al guardar.
      </p>

      <nav class="pg__nav">
        <PageTabs
          label="Páginas"
          tabs={Object.keys(PAGES).map((key) => ({ key, name: NAMES[key] }))}
          active={page()}
          onSelect={(name) => {
            window.location.hash = name;
          }}
        />
      </nav>

      {/* la de ejemplo es una pantalla entera; las otras, secciones a dos columnas */}
      <div classList={{ pg__sections: page() !== 'ejemplo' }}>
        {PAGES[page()]?.()}
      </div>

      <h2 class="pg__heading">Bitácora</h2>
      <ul class="pg__log">
        <For each={log()}>{(line) => <li>{line}</li>}</For>
      </ul>

      {/* siempre a mano: cambiar de tema sin perder de vista la pieza */}
      <div class="pg__float">
        <Button
          size="sm"
          onClick={() => {
            // no es modal: el botón sigue a mano y no debe abrir otra encima
            if (!document.querySelector('.pg__theme'))
              overlay.sheet(ThemeSheet, {});
          }}
        >
          Tema: {theme()}…
        </Button>
      </div>
    </main>
  );
}
