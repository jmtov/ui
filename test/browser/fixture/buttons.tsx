// Página mínima para las pruebas de Button e IconButton: solo lo que ellas tocan.
import Search from 'lucide-solid/icons/search';
import { createSignal } from 'solid-js';
import { render } from 'solid-js/web';
import '../../../src/styles/tokens.css';
import '../../../src/styles/themes/dark.css';
import { Button, IconButton, TooltipHost } from '../../../src';

function App() {
  const [clics, setClics] = createSignal(0);
  const [enviado, setEnviado] = createSignal(false);
  const [tipoEnviado, setTipoEnviado] = createSignal(false);
  const [enlaceClics, setEnlaceClics] = createSignal(0);
  const [ctrlClics, setCtrlClics] = createSignal(0);
  const [entradas, setEntradas] = createSignal(0);
  return (
    <>
      <div id="nativos">
        <Button
          name="nombre"
          data-x="1"
          title="Guardar cambios"
          aria-describedby="ayuda"
          onClick={() => setClics((n) => n + 1)}
        >
          Guardar
        </Button>
        <p id="ayuda">Ayuda del botón</p>
        <p data-testid="clics">{clics()}</p>
      </div>

      <form
        id="envio"
        onSubmit={(event) => {
          event.preventDefault();
          setEnviado(true);
        }}
      >
        <Button type="submit">Enviar</Button>
      </form>
      <p data-testid="enviado">{String(enviado())}</p>

      <form
        id="tipo"
        onSubmit={(event) => {
          event.preventDefault();
          setTipoEnviado(true);
        }}
      >
        <Button>Sin tipo</Button>
      </form>
      <p data-testid="tipo-enviado">{String(tipoEnviado())}</p>

      <div id="estado">
        <Button pressed>Activo</Button>
        <Button pressed={false}>Inactivo</Button>
      </div>

      <div id="enlace">
        <Button
          href="/destino-prueba.html"
          onClick={() => setEnlaceClics((n) => n + 1)}
        >
          Ir
        </Button>
        <Button
          href="/destino-prueba.html"
          onClick={() => setCtrlClics((n) => n + 1)}
        >
          Ir con ctrl
        </Button>
      </div>
      <p data-testid="enlace-clics">{enlaceClics()}</p>
      <p data-testid="ctrl-clics">{ctrlClics()}</p>

      <div id="foco">
        <input id="campo" aria-label="Campo" />
        <Button keepFocus>Guardar campo</Button>
      </div>

      <div id="tamano">
        <Button size="sm" icon={Search} label="Buscar" />
      </div>

      <div id="sombra">
        <Button>Con sombra</Button>
      </div>

      <div id="entrada">
        <Button
          label="Ayuda del campo"
          onPointerEnter={() => setEntradas((n) => n + 1)}
        >
          Ayuda
        </Button>
      </div>
      <p data-testid="entradas">{entradas()}</p>

      <div id="icono">
        <IconButton label="Ajustes" icon={Search} />
        <IconButton label="Vista" icon={Search} pressed />
      </div>

      <div id="tonos">
        <Button tone="accent">Acento</Button>
        <Button tone="success">Éxito</Button>
        <Button tone="warning">Aviso</Button>
        <Button tone="danger">Peligro</Button>
      </div>
      <TooltipHost />
    </>
  );
}

render(() => <App />, document.getElementById('root') as HTMLElement);
