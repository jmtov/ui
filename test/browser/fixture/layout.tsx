// Página para las pruebas de Collapsible, PageTabs, TabContent, las variantes de
// Sheet, la fila que se desplaza, las alturas de control y el cierre de capas.
import { createSignal, For } from 'solid-js';
import { render } from 'solid-js/web';
import '../../../src/styles/tokens.css';
import '../../../src/styles/themes/dark.css';
import {
  Button,
  Chip,
  Collapsible,
  IconButton,
  Menu,
  OverlayProvider,
  PageTabs,
  SearchInput,
  SegmentedControl,
  SegmentedRow,
  Sheet,
  type SheetLayerProps,
  TabContent,
  useOverlay,
} from '../../../src';

const X = () => <svg viewBox="0 0 1 1" aria-hidden="true" />;
const KEYS = ['uno', 'dos', 'tres'] as const;
type Key = (typeof KEYS)[number];
const MANY = Array.from({ length: 10 }, (_, i) => ({
  id: `o${i}`,
  name: `Opción larga ${i}`,
}));

function LayerSheet(props: SheetLayerProps) {
  return (
    <Sheet open={props.open} onClose={props.onClose} title="Capa">
      <Button onClick={() => props.close()}>Cerrar la capa</Button>
    </Sheet>
  );
}

function App() {
  const overlay = useOverlay();
  const [tab, setTab] = createSignal<Key>('uno');
  const [open, setOpen] = createSignal(false);
  const [sheet, setSheet] = createSignal<
    'bottom' | 'right' | 'left' | 'free' | 'bare' | null
  >(null);
  const [choice, setChoice] = createSignal('o0');
  const [taps, setTaps] = createSignal(0);
  let snackbar: { close: () => void } | undefined;
  const closer =
    (name: 'bottom' | 'right' | 'left' | 'free' | 'bare') => () => {
      if (sheet() === name) setSheet(null);
    };

  return (
    <>
      <div id="plegable">
        <Collapsible title="Sola" note="(3)" defaultOpen={false}>
          <button type="button">Dentro</button>
        </Collapsible>
        <Collapsible
          title="Controlada"
          open={open()}
          onOpenChange={setOpen}
          as="h3"
        >
          <p>Contenido controlado</p>
        </Collapsible>
        <p data-testid="abierta">{String(open())}</p>
        <Button onClick={() => setOpen(true)}>Abrir desde fuera</Button>
      </div>

      <div id="pestanas">
        <PageTabs
          label="Secciones"
          tabs={[
            { key: 'uno', name: 'Uno' },
            { key: 'dos', name: 'Dos', count: 4 },
            { key: 'tres', name: 'Tres' },
          ]}
          active={tab()}
          onSelect={setTab}
        />
        <TabContent current={tab()} order={KEYS}>
          {(shown) => <p data-testid="contenido">Contenido {shown()}</p>}
        </TabContent>
      </div>

      <div id="muchas">
        <PageTabs
          label="Muchas"
          roomy
          tabs={MANY.map((o) => ({ key: o.id, name: o.name }))}
          active={choice()}
          onSelect={setChoice}
        />
      </div>

      <div id="sangrada">
        <SegmentedRow
          label="Elegir"
          options={MANY}
          value={choice()}
          onChange={setChoice}
        />
      </div>

      <div id="alturas">
        <For each={['sm', 'md', 'lg'] as const}>
          {(size) => (
            <div data-size={size}>
              <Button size={size}>Botón {size}</Button>
              <IconButton size={size} label={`Icono ${size}`} icon={X} />
              <SearchInput size={size} value="" onInput={() => {}} />
            </div>
          )}
        </For>
        <Chip onClick={() => {}}>Chip</Chip>
        <SegmentedControl
          options={[
            { id: 'a', name: 'A' },
            { id: 'b', name: 'B' },
          ]}
          value="a"
          onChange={() => {}}
        />
      </div>

      <div id="capas">
        <Button onClick={() => setSheet('bottom')}>Hoja abajo</Button>
        <Button onClick={() => setSheet('right')}>Hoja al costado</Button>
        <Button onClick={() => setSheet('left')}>Hoja a la izquierda</Button>
        <Button onClick={() => setSheet('free')}>Hoja libre</Button>
        <Button onClick={() => setSheet('bare')}>Hoja sin botón</Button>
        <Button onClick={() => setTaps((n) => n + 1)}>Contar: {taps()}</Button>
        <Button onClick={() => overlay.sheet(LayerSheet, {})}>
          Abrir capa
        </Button>
        <Button
          onClick={() => {
            snackbar = overlay.snackbar({ message: 'Aviso de prueba' });
          }}
        >
          Avisar
        </Button>
        <Button onClick={() => snackbar?.close()}>Quitar aviso</Button>
        <Menu label="Menú" items={[{ label: 'Opción', onSelect: () => {} }]} />
      </div>

      <Sheet
        open={sheet() === 'bottom'}
        onClose={closer('bottom')}
        title="Abajo"
      >
        <p>Cuerpo</p>
      </Sheet>
      <Sheet
        open={sheet() === 'right'}
        onClose={closer('right')}
        title="Costado"
        side="right"
      >
        <p>Cuerpo</p>
      </Sheet>
      <Sheet
        open={sheet() === 'left'}
        onClose={closer('left')}
        title="Izquierda"
        side="left"
      >
        <p>Cuerpo</p>
      </Sheet>
      <Sheet
        open={sheet() === 'free'}
        onClose={closer('free')}
        title="Libre"
        modal={false}
      >
        <input aria-label="Campo libre" />
      </Sheet>
      <Sheet
        open={sheet() === 'bare'}
        onClose={closer('bare')}
        title="Sin botón"
        side="right"
        closeButton={false}
      >
        <p>Cuerpo</p>
      </Sheet>
    </>
  );
}

render(
  () => (
    <OverlayProvider>
      <App />
    </OverlayProvider>
  ),
  document.getElementById('root') as HTMLElement,
);
