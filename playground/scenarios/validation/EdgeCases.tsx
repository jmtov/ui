import { createSignal, type JSX } from 'solid-js';
import {
  CheckRow,
  FieldInput,
  FieldRow,
  Group,
  SegmentedRow,
  SwitchRow,
  TextRow,
} from '../../../src';
import { logLine } from '../../log';
import { PERIODS } from './validation.options';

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

function Disabled() {
  return (
    <Scenario title="Deshabilitado" note="Nada responde al toque.">
      <Group>
        <TextRow label="Texto" value="Fijo" onInput={() => {}} disabled />
        <SegmentedRow
          label="Periodo"
          options={PERIODS}
          value="month"
          disabled
          onChange={() => {}}
        />
        <SwitchRow label="Avisos" checked disabled onChange={() => {}} />
        <CheckRow label="Acepto" checked disabled onChange={() => {}} />
      </Group>
    </Scenario>
  );
}

function Repetir() {
  const [cada, setCada] = createSignal('1');
  const [unidad, setUnidad] = createSignal('semanas');
  return (
    <Scenario
      title="Fila con varios controles"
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

function Boton() {
  const [veces, setVeces] = createSignal(0);
  return (
    <Scenario
      title="Fila que es un botón"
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

export default function EdgeCases() {
  return (
    <>
      <Disabled />
      <Repetir />
      <Boton />
    </>
  );
}
