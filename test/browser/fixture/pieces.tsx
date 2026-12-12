// Página mínima para las pruebas de Avatar, EmptyState, SectionTitle y Skeleton.
import { createSignal } from 'solid-js';
import { render } from 'solid-js/web';
import '../../../src/styles/tokens.css';
import { Avatar, EmptyState, SectionTitle, Skeleton } from '../../../src';

// Una imagen válida, sin red.
const FOTO = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="#0a6a85"/></svg>',
)}`;

// Vite responde una página, no una imagen: el navegador la rechaza y la imagen falla.
const ROTA = '/no-existe.png';

function App() {
  const [foto, setFoto] = createSignal(ROTA);
  const [toques, setToques] = createSignal(0);
  const [grande, setGrande] = createSignal(false);
  return (
    <>
      <div id="avatares">
        <Avatar name="Ana Pérez" />
        <Avatar name="@maria lopez garcia" />
        <Avatar name="Luis Gómez" src={ROTA} />
        <Avatar name="Rita Soto" src={foto()} />
        <button type="button" onClick={() => setFoto(FOTO)}>
          Cambiar foto
        </button>
      </div>

      <div id="vacio-normal">
        <EmptyState
          title="Sin movimientos"
          description="Cuando registres uno, aparece aquí."
          action={{
            label: 'Agregar movimiento',
            onClick: () => setToques((n) => n + 1),
          }}
        />
      </div>
      <div id="vacio-compacto">
        <EmptyState
          compact
          title="Sin gastos"
          description="Nada todavía."
          action={{
            label: 'Agregar gasto',
            onClick: () => setToques((n) => n + 1),
          }}
        />
      </div>
      <p data-testid="toques">{toques()}</p>

      <div id="titulo">
        <SectionTitle as="h3" count={0}>
          Pendientes
        </SectionTitle>
      </div>

      <div id="hueso">
        <Skeleton width="120px" height="20px" radius="6px" />
      </div>
      <div id="cambia">
        <Skeleton
          width={grande() ? '120px' : '60px'}
          height={grande() ? '20px' : '12px'}
        />
        <button type="button" onClick={() => setGrande((v) => !v)}>
          Cambiar tamaño
        </button>
      </div>
      <div id="gana">
        <Skeleton width="120px" style={{ '--skeleton-w': '30px' }} />
        <Skeleton width="120px" style={{ width: '40px' }} />
      </div>
    </>
  );
}

render(() => <App />, document.getElementById('root') as HTMLElement);
