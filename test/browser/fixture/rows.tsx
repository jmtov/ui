// Página mínima para las pruebas de FieldRow, FieldInput, TextRow, PickerRow y Row.
import Ellipsis from 'lucide-solid/icons/ellipsis';
import { createSignal } from 'solid-js';
import { render } from 'solid-js/web';
import '../../../src/styles/tokens.css';
import '../../../src/styles/themes/dark.css';
import {
  FieldInput,
  FieldRow,
  Group,
  IconButton,
  PickerRow,
  Row,
  TextRow,
} from '../../../src';

function App() {
  const [fecha, setFecha] = createSignal('2026-01-01');
  const [hora, setHora] = createSignal('09:30');
  const [enlaceClics, setEnlaceClics] = createSignal(0);
  const [botonClics, setBotonClics] = createSignal(0);
  const [deshabilitadaClics, setDeshabilitadaClics] = createSignal(0);
  const [filaClics, setFilaClics] = createSignal(0);
  const [trailingClics, setTrailingClics] = createSignal(0);
  const [filaBotonClics, setFilaBotonClics] = createSignal(0);
  return (
    <>
      <div id="sin-error">
        <FieldRow label="Monto">
          <FieldInput
            aria-label="Monto sin error"
            value=""
            onInput={() => {}}
          />
        </FieldRow>
      </div>
      <div id="con-error">
        <FieldRow label="Monto" error="Falta el monto">
          <FieldInput
            aria-label="Monto con error"
            value=""
            onInput={() => {}}
          />
        </FieldRow>
      </div>

      <div id="grupo">
        <Group title="Grupo" hint="Nota del grupo">
          <FieldRow label="Uno">
            <FieldInput aria-label="Uno" value="" onInput={() => {}} />
          </FieldRow>
          <FieldRow label="Dos" error="Hay un problema">
            <FieldInput aria-label="Dos" value="" onInput={() => {}} />
          </FieldRow>
        </Group>
      </div>

      <div id="texto-error">
        <TextRow
          label="Nombre"
          value=""
          onInput={() => {}}
          error="Obligatorio"
        />
      </div>
      <div id="texto-ok">
        <TextRow label="Correo" value="" onInput={() => {}} />
      </div>

      <div id="nativos">
        <FieldInput
          aria-label="Cantidad"
          name="cantidad"
          placeholder="0"
          inputMode="decimal"
          maxLength={5}
          data-x="1"
          aria-describedby="ayuda-campo"
          class="extra"
          value=""
          onInput={() => {}}
        />
        <p id="ayuda-campo">Ayuda del campo</p>
      </div>

      <div id="picker">
        <PickerRow
          label="Fecha"
          text={fecha()}
          type="date"
          value={fecha()}
          onInput={setFecha}
        />
        <PickerRow
          label="Hora"
          text={hora()}
          type="time"
          value={hora()}
          onInput={setHora}
        />
        <p data-testid="fecha">{fecha()}</p>
      </div>

      <div id="solo">
        <Row title="Solo informativa" description="Sin acción" />
      </div>
      <div id="boton">
        <Row
          title="Botón"
          description="Con onClick"
          onClick={() => setBotonClics((n) => n + 1)}
        />
      </div>
      <div id="enlace">
        <Row
          title="Enlace"
          description="Con href"
          href="/destino-prueba.html"
          onClick={() => setEnlaceClics((n) => n + 1)}
        />
      </div>
      <div id="deshabilitada">
        <Row
          title="Deshabilitada"
          description="No responde"
          disabled
          onClick={() => setDeshabilitadaClics((n) => n + 1)}
        />
      </div>
      <div id="con-trailing">
        <Row
          title="Con trailing"
          description="El ícono es hermano"
          onClick={() => setFilaClics((n) => n + 1)}
          trailing={
            <IconButton
              label="Más"
              icon={Ellipsis}
              onClick={() => setTrailingClics((n) => n + 1)}
            />
          }
        />
      </div>

      <div id="fila-boton">
        <FieldRow
          label="Fecha"
          as="button"
          onClick={() => setFilaBotonClics((n) => n + 1)}
        >
          <span>Hoy</span>
        </FieldRow>
      </div>
      <div id="etiqueta-for">
        <FieldRow label="Rango" as="div" labelFor="rango-desde">
          <FieldInput
            id="rango-desde"
            aria-label="Desde"
            value=""
            onInput={() => {}}
          />
          <FieldInput aria-label="Hasta" value="" onInput={() => {}} />
        </FieldRow>
      </div>
      <div id="etiqueta-clase">
        <FieldRow label="Clase" labelClass="extra-etiqueta">
          <FieldInput aria-label="Con clase" value="" onInput={() => {}} />
        </FieldRow>
      </div>
      <div id="etiqueta-oculta">
        <FieldRow label="Oculta" as="div" labelFor="oculta-campo" labelHidden>
          <FieldInput
            id="oculta-campo"
            aria-label="Nombre accesible"
            value=""
            onInput={() => {}}
          />
        </FieldRow>
      </div>

      <p data-testid="fila-boton-clics">{filaBotonClics()}</p>
      <p data-testid="boton-clics">{botonClics()}</p>
      <p data-testid="enlace-clics">{enlaceClics()}</p>
      <p data-testid="deshabilitada-clics">{deshabilitadaClics()}</p>
      <p data-testid="fila-clics">{filaClics()}</p>
      <p data-testid="trailing-clics">{trailingClics()}</p>
    </>
  );
}

render(() => <App />, document.getElementById('root') as HTMLElement);
