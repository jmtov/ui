// Tareas: las pendientes como filas y el formulario de una nueva.
import Bell from 'lucide-solid/icons/bell';
import Calendar from 'lucide-solid/icons/calendar';
import Ellipsis from 'lucide-solid/icons/ellipsis';
import Flag from 'lucide-solid/icons/flag';
import Type from 'lucide-solid/icons/type';
import { createSignal, For } from 'solid-js';
import {
  Button,
  Checkbox,
  CheckRow,
  ChipsRow,
  ConfirmDialog,
  FieldInput,
  FieldRow,
  Group,
  HelperText,
  IconButton,
  PickerRow,
  Row,
  SegmentedRow,
  SliderRow,
  Switch,
  SwitchRow,
  Tabs,
  TextAreaRow,
  TextRow,
  useOverlay,
} from '../../../src';
import { logLine } from '../../log';
import { TASK_FILTERS, TASKS, TOPICS } from './example.constants';
import styles from './example.module.css';

export default function TasksTab() {
  const overlay = useOverlay();
  const [filter, setFilter] = createSignal('all');
  const [done, setDone] = createSignal<string[]>([]);
  const [follow, setFollow] = createSignal(true);
  const [title, setTitle] = createSignal('');
  const [remind, setRemind] = createSignal(true);
  const [urgent, setUrgent] = createSignal(false);
  const [state, setState] = createSignal<'todo' | 'doing'>('todo');
  const [effort, setEffort] = createSignal<number | undefined>();
  const [day, setDay] = createSignal('2026-12-20');
  const [detail, setDetail] = createSignal('');
  const [topics, setTopics] = createSignal<string[]>(['huerto']);
  const [confirming, setConfirming] = createSignal(false);

  const toggle = (id: string, on: boolean) =>
    setDone((list) => (on ? [...list, id] : list.filter((x) => x !== id)));

  return (
    <div class={styles.listing}>
      <Tabs
        compact
        label="Cuáles ver"
        tabs={TASK_FILTERS}
        active={filter()}
        onSelect={setFilter}
      />

      <Group title="Pendientes" hint="Se ordenan por fecha.">
        <For each={TASKS}>
          {(task) => (
            <Row
              title={task.title}
              description={task.due}
              leading={
                <Checkbox
                  checked={done().includes(task.id)}
                  onChange={(on) => toggle(task.id, on)}
                  aria-label={`Hecha: ${task.title}`}
                />
              }
              trailing={
                <IconButton
                  label="Más"
                  icon={Ellipsis}
                  onClick={() => logLine(task.title)}
                />
              }
            />
          )}
        </For>
        <Row
          title="Seguir las de mi equipo"
          trailing={
            <Switch
              checked={follow()}
              onChange={setFollow}
              aria-label="Seguir las de mi equipo"
            />
          }
        />
      </Group>

      <Group title="Nueva tarea">
        <TextRow
          label="Título"
          icon={Type}
          value={title()}
          onInput={setTitle}
          placeholder="Qué hay que hacer"
        />
        <FieldRow label="Lugar" hint="Opcional">
          <FieldInput placeholder="Salón comunal" />
        </FieldRow>
        <SegmentedRow
          label="Estado"
          options={[
            { id: 'todo', name: 'Por hacer' },
            { id: 'doing', name: 'En curso' },
          ]}
          value={state()}
          onChange={setState}
        />
        <PickerRow
          label="Fecha"
          icon={Calendar}
          type="date"
          text={day()}
          value={day()}
          onInput={setDay}
        />
        <SliderRow
          label="Esfuerzo"
          value={effort()}
          onChange={setEffort}
          ends={['Poco', 'Mucho']}
        />
        <SwitchRow
          label="Recordarme"
          icon={Bell}
          checked={remind()}
          onChange={setRemind}
        />
        <CheckRow
          label="Urgente"
          icon={Flag}
          checked={urgent()}
          onChange={setUrgent}
        />
        <ChipsRow
          label="Temas"
          options={TOPICS}
          value={topics()}
          onChange={setTopics}
        />
        <TextAreaRow label="Detalle" value={detail()} onInput={setDetail} />
      </Group>
      <HelperText>Las tareas las ve toda la juntanza.</HelperText>

      <div class={styles.actions}>
        <Button tone="danger" onClick={() => setConfirming(true)}>
          Descartar
        </Button>
        <Button
          variant="solid"
          onClick={() =>
            overlay.snackbar({
              message: 'Tarea creada',
              detail: title() || 'Sin título',
            })
          }
        >
          Crear tarea
        </Button>
      </div>

      <ConfirmDialog
        open={confirming()}
        tone="danger"
        title="¿Descartar la tarea?"
        message="Se pierde lo que escribiste."
        confirmLabel="Descartar"
        onConfirm={() => {
          setTitle('');
          setDetail('');
          setConfirming(false);
        }}
        onClose={() => setConfirming(false)}
      />
    </div>
  );
}
