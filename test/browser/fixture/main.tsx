// Página mínima para las pruebas de navegador: solo lo que ellas tocan.
import { createSignal, Show } from 'solid-js';
import { render } from 'solid-js/web';
import '../../../src/styles/tokens.css';
import {
  Button,
  OverlayProvider,
  PopoverMenu,
  Sheet,
  useOverlay,
} from '../../../src';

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
        <PopoverMenu
          label="Más"
          options={[{ label: 'Uno', onSelect: () => setTaps((n) => n + 1) }]}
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
