import CalendarDays from 'lucide-solid/icons/calendar-days';
import CalendarRange from 'lucide-solid/icons/calendar-range';
import Sun from 'lucide-solid/icons/sun';
import { createSignal, type JSX } from 'solid-js';
import {
  Button,
  Group,
  SegmentedControl,
  type SegmentedOption,
  Sheet,
  TextRow,
} from '../../src';

type Periodo = 'dia' | 'semana' | 'mes';

const PERIODOS: SegmentedOption<Periodo>[] = [
  { id: 'dia', name: 'Día', icon: Sun },
  { id: 'semana', name: 'Semana', icon: CalendarRange },
  { id: 'mes', name: 'Mes', icon: CalendarDays },
];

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

function Basic() {
  const [monto, setMonto] = createSignal('12');
  const [nota, setNota] = createSignal('');
  const [periodo, setPeriodo] = createSignal<Periodo>('semana');
  return (
    <Scenario
      title="1. Grupo con filas"
      note="Monto queda seleccionado al enfocar: escribir lo reemplaza. Las filas van juntas en una tarjeta; título y nota van fuera."
    >
      <Group title="Cuenta" hint="El monto admite decimales.">
        <TextRow
          label="Monto"
          value={monto()}
          onInput={setMonto}
          inputMode="decimal"
          selectOnFocus
        />
        <TextRow
          label="Nota"
          value={nota()}
          onInput={setNota}
          placeholder="Opcional"
        />
        <SegmentedControl
          label="Periodo"
          options={PERIODOS}
          value={periodo()}
          onChange={setPeriodo}
        />
      </Group>
      <p class="pg__muted">
        Valor: {monto()} · {nota() || '—'} · {periodo()}
      </p>
    </Scenario>
  );
}

function EnHoja() {
  const [open, setOpen] = createSignal(false);
  const [dias, setDias] = createSignal('7');
  return (
    <Scenario
      title="2. Grupo dentro de una hoja"
      note="El contenido de la hoja no trae margen lateral: el pg__inset lo pone."
    >
      <Button onClick={() => setOpen(true)}>Abrir</Button>
      <Sheet open={open()} onClose={() => setOpen(false)} title="Recordatorio">
        <div class="pg__inset">
          <Group title="Aviso">
            <TextRow
              label="Días antes"
              value={dias()}
              onInput={setDias}
              inputMode="numeric"
              selectOnFocus
            />
          </Group>
          <p class="pg__muted">Valor: {dias()}</p>
        </div>
      </Sheet>
    </Scenario>
  );
}

function Deshabilitado() {
  const [periodo, setPeriodo] = createSignal<Periodo>('mes');
  return (
    <Scenario
      title="3. Deshabilitado"
      note="Ninguna opción responde al toque; el valor queda como está."
    >
      <SegmentedControl
        label="Periodo"
        options={PERIODOS}
        value={periodo()}
        disabled
        onChange={setPeriodo}
      />
      <p class="pg__muted">Valor: {periodo()}</p>
    </Scenario>
  );
}

export default function Fields() {
  return (
    <div class="pg__long">
      <Basic />
      <EnHoja />
      <Deshabilitado />
    </div>
  );
}
