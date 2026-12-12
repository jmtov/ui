// Página mínima para las pruebas de Menu y de la confirmación con tono: solo lo
// que ellas tocan. Cada menú tiene su sitio fijo para probar el volteo y el
// espacio con poca altura.
import ArrowUpDown from 'lucide-solid/icons/arrow-up-down';
import { createSignal } from 'solid-js';
import { render } from 'solid-js/web';
import '../../../src/styles/tokens.css';
import '../../../src/styles/themes/dark.css';
import { Button, Menu, OverlayProvider, useOverlay } from '../../../src';

const muchas = Array.from({ length: 30 }, (_, i) => ({
  label: `Opción ${i + 1}`,
  onSelect: () => {},
}));

function App() {
  const overlay = useOverlay();
  const [elegido, setElegido] = createSignal('');
  const [orden, setOrden] = createSignal('nombre');
  const elige = (nombre: string) => () => setElegido(nombre);

  return (
    <>
      <div style={{ position: 'fixed', top: '8px', right: '8px' }}>
        <Menu
          label="Opciones de la playlist"
          note="Se guarda al instante"
          groups={[
            {
              label: 'Vista',
              items: [
                {
                  label: 'Por nombre',
                  checked: orden() === 'nombre',
                  onSelect: () => setOrden('nombre'),
                },
                {
                  label: 'Por fecha',
                  description: 'Las más nuevas primero',
                  checked: orden() === 'fecha',
                  onSelect: () => setOrden('fecha'),
                },
              ],
            },
            {
              items: [
                { label: 'Compartir', onSelect: elige('Compartir') },
                {
                  label: 'Desactivada',
                  disabled: true,
                  onSelect: elige('Desactivada'),
                },
                {
                  label: 'Eliminar',
                  tone: 'danger',
                  onSelect: elige('Eliminar'),
                },
              ],
            },
          ]}
        />
      </div>
      <p data-testid="elegido">{elegido()}</p>
      <p data-testid="orden">{orden()}</p>

      <div style={{ position: 'fixed', bottom: '0', right: '0' }}>
        <Menu label="Abajo" items={muchas} />
      </div>

      <div style={{ position: 'fixed', top: '100px', right: '8px' }}>
        <Menu label="Medio" items={muchas} />
      </div>

      <div style={{ position: 'fixed', top: '8px', left: '8px' }}>
        <Menu
          label="Ordenar la lista"
          trigger={{ label: 'Ordenar', icon: ArrowUpDown }}
          items={[{ label: 'A-Z', onSelect: () => {} }]}
        />
      </div>

      <div style={{ position: 'fixed', top: '200px', left: '8px' }}>
        <Button
          onClick={() =>
            overlay.confirm({ title: '¿Publicar?', tone: 'default' })
          }
        >
          Confirmación default
        </Button>
        <Button onClick={() => overlay.confirm({ title: '¿Borrar?' })}>
          Confirmación sin tono
        </Button>
      </div>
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
