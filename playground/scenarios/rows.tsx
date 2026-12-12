import Ellipsis from 'lucide-solid/icons/ellipsis';
import Trash from 'lucide-solid/icons/trash';
import { createSignal, type JSX } from 'solid-js';
import {
  FieldInput,
  FieldRow,
  Group,
  HelperText,
  IconButton,
  PickerRow,
  Row,
  TextRow,
} from '../../src';
import { logLine } from '../log';

function Scenario(props: {
  title: string;
  note: string;
  children: JSX.Element;
}) {
  return (
    <div class="pg__card">
      <strong>{props.title}</strong>
      <p class="pg__muted">{props.note}</p>
      {props.children}
    </div>
  );
}

function Campos() {
  const [monto, setMonto] = createSignal('');
  const [nombre, setNombre] = createSignal('Ana');
  const [fecha, setFecha] = createSignal('2026-03-04');
  const [hora, setHora] = createSignal('09:30');
  return (
    <Scenario
      title="1. Campos con error"
      note="Con error, el mensaje va debajo de la fila a todo el ancho y el campo queda aria-invalid. Sin error, la fila mide lo de siempre."
    >
      <Group
        title="Cuenta"
        hint="La fecha es la de elaboración. Si la dejas vacía, se usa la de hoy."
      >
        <FieldRow label="Monto">
          <FieldInput
            inputMode="decimal"
            value={monto()}
            onInput={(event) => setMonto(event.currentTarget.value)}
            placeholder="0"
          />
        </FieldRow>
        <FieldRow label="Monto" error="El monto es obligatorio">
          <FieldInput
            inputMode="decimal"
            value={monto()}
            aria-invalid="true"
            onInput={(event) => setMonto(event.currentTarget.value)}
            placeholder="0"
          />
        </FieldRow>
        <TextRow
          label="Nombre"
          value={nombre()}
          onInput={setNombre}
          error={nombre().trim() ? undefined : 'Falta el nombre'}
        />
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
      </Group>
      <HelperText>Una nota suelta, fuera de un grupo.</HelperText>
      <p class="pg__muted">
        Valor: {fecha()} {hora()} · {nombre()}
      </p>
    </Scenario>
  );
}

function Repetir() {
  const [cada, setCada] = createSignal('1');
  const [unidad, setUnidad] = createSignal('semanas');
  return (
    <Scenario
      title="2. Fila con varios controles"
      note="RecurrenceRow de ejemplo: FieldRow as=div, cada control con su propio nombre accesible."
    >
      <Group>
        <FieldRow label="Repetir" as="div">
          <FieldInput
            type="number"
            aria-label="Cada"
            inputMode="numeric"
            value={cada()}
            onInput={(event) => setCada(event.currentTarget.value)}
          />
          <FieldInput
            aria-label="Unidad"
            value={unidad()}
            onInput={(event) => setUnidad(event.currentTarget.value)}
          />
        </FieldRow>
      </Group>
      <p class="pg__muted">
        Cada {cada()} {unidad()}
      </p>
    </Scenario>
  );
}

function Filas() {
  const [clics, setClics] = createSignal(0);
  return (
    <Scenario
      title="3. Filas de acción"
      note="Sin acción es un div; con onClick, un botón; con href, un enlace. El trailing no dispara la acción de la fila."
    >
      <Group>
        <Row
          title="Solo informativa"
          description="Un div: ni botón ni enlace"
        />
        <Row
          title="Botón"
          description="Con onClick"
          onClick={() => {
            setClics((n) => n + 1);
            logLine('Row botón');
          }}
        />
        <Row
          title="Enlace"
          description="Con href y onClick: un clic normal no navega"
          href="/destino-prueba.html"
          onClick={() => logLine('Row enlace')}
        />
        <Row
          title="Peligro"
          tone="danger"
          description="Tono danger"
          onClick={() => logLine('Row peligro')}
          leading={<Trash size={18} />}
        />
        <Row
          title="Deshabilitada"
          description="No llama onClick"
          disabled
          onClick={() => logLine('no debería verse')}
        />
        <Row
          title="Con trailing"
          description="El ícono es hermano, no parte de la fila"
          onClick={() => logLine('Row con trailing')}
          trailing={
            <IconButton
              label="Más"
              icon={Ellipsis}
              onClick={() => logLine('trailing')}
            />
          }
        />
      </Group>
      <p class="pg__muted">Clics en la fila de botón: {clics()}</p>
    </Scenario>
  );
}

function Boton() {
  const [veces, setVeces] = createSignal(0);
  return (
    <Scenario
      title="4. Fila que es un botón"
      note="FieldRow as=button: la fila entera es un botón; el valor va a la derecha."
    >
      <Group>
        <FieldRow
          label="Fecha"
          as="button"
          onClick={() => {
            setVeces((n) => n + 1);
            logLine('FieldRow botón');
          }}
        >
          <span>Hoy</span>
        </FieldRow>
      </Group>
      <p class="pg__muted">Clics en la fila: {veces()}</p>
    </Scenario>
  );
}

export default function Rows() {
  return (
    <div class="pg__long">
      <Campos />
      <Repetir />
      <Filas />
      <Boton />
    </div>
  );
}
