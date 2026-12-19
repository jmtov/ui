// Página mínima para las pruebas de navegador: solo lo que ellas tocan.
import {
  createContext,
  createSignal,
  onCleanup,
  Show,
  useContext,
} from 'solid-js';
import { render } from 'solid-js/web';
import '../../../src/styles/tokens.css';
import {
  Button,
  Menu,
  OverlayProvider,
  Sheet,
  type SheetLayerProps,
  useOverlay,
} from '../../../src';

// un contexto de la app, debajo del OverlayProvider, que la hoja debe ver
const AppContext = createContext('sin contexto');

function ContextSheet(props: SheetLayerProps) {
  const value = useContext(AppContext);
  onCleanup(() => {
    (window as unknown as { sheetCleanups: number }).sheetCleanups += 1;
  });
  return (
    <Sheet
      open={props.open}
      onClose={props.onClose}
      title={`Contexto ${value}`}
    >
      <Button onClick={() => props.close()}>Cerrar contexto</Button>
    </Sheet>
  );
}

// abre una hoja y se desmonta enseguida: la hoja debe seguir viva
function Opener(props: { onOpened: () => void }) {
  const overlay = useOverlay();
  return (
    <Button
      onClick={() => {
        void overlay.sheet(ContextSheet, {});
        props.onOpened();
      }}
    >
      Hoja con contexto
    </Button>
  );
}

function ContextArea() {
  const [shown, setShown] = createSignal(true);
  return (
    <AppContext.Provider value="de la app">
      <Show when={shown()}>
        <Opener onOpened={() => setShown(false)} />
      </Show>
    </AppContext.Provider>
  );
}

(window as unknown as { sheetCleanups: number }).sheetCleanups = 0;

function App() {
  const overlay = useOverlay();
  const [outer, setOuter] = createSignal(false);
  const [inner, setInner] = createSignal(false);
  const [name, setName] = createSignal<string | null>(null);
  const [taps, setTaps] = createSignal(0);
  return (
    <>
      <Button onClick={() => setOuter(true)}>Abrir</Button>
      <Button onClick={() => setTaps((n) => n + 1)}>Contar: {taps()}</Button>
      <Button onClick={() => setName('Luz')}>Con datos</Button>
      <ContextArea />
      {/* la barra fija de una app, después en el HTML */}
      <div class="bar" />

      <Sheet open={outer()} onClose={() => setOuter(false)} title="Primera">
        <Button onClick={() => setInner(true)}>Otra</Button>
        <Button onClick={() => overlay.confirm({ title: '¿Borrar?' })}>
          Confirmar
        </Button>
        <Button
          onClick={() =>
            overlay.snackbar({
              message: 'Guardado',
              action: {
                label: 'Deshacer',
                icon: <span>↶</span>,
                onClick: () => setTaps((n) => n + 1),
              },
            })
          }
        >
          Avisar
        </Button>
        <Menu
          label="Más"
          items={[{ label: 'Uno', onSelect: () => setTaps((n) => n + 1) }]}
        />
        <Sheet open={inner()} onClose={() => setInner(false)} title="Segunda">
          <input aria-label="Campo" />
        </Sheet>
      </Sheet>

      <Sheet
        open={name() != null}
        onClose={() => setName(null)}
        title={name() ?? ''}
        autofocus={false}
      >
        <Show when={name()}>
          {(value) => <input aria-label={`Campo de ${value()}`} />}
        </Show>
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
