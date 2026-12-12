import UserIcon from 'lucide-solid/icons/user';
import { createSignal, type JSX } from 'solid-js';
import {
  CheckRow,
  Group,
  type SelectItem,
  SelectRow,
  TextAreaRow,
  useOverlay,
} from '../../src';
import { logLine } from '../log';

const PEOPLE: SelectItem[] = [
  { id: 'ana', title: 'Ana Ejemplo', icon: UserIcon },
  { id: 'luz', title: 'Luz Espejo', icon: UserIcon },
  { id: 'tomas', title: 'Tomás Prueba', icon: UserIcon },
];

const TAGS: SelectItem[] = [
  { id: 'urgente', title: 'Urgente', tone: 'danger' },
  { id: 'salud', title: 'Salud', tone: 'success' },
  { id: 'pendiente', title: 'Pendiente', tone: 'warning' },
  { id: 'casa', title: 'Casa', tone: 'muted' },
];

const TOPICS: SelectItem[] = [
  {
    id: 'agua',
    title: 'Agua',
    groupId: 'servicios',
    description: 'Red y cortes',
  },
  { id: 'luz', title: 'Luz', groupId: 'servicios', description: 'Factura' },
  { id: 'gas', title: 'Gas', groupId: 'servicios' },
  { id: 'musica', title: 'Música', groupId: 'ocio', tag: 'Sonos' },
  { id: 'mañana', title: 'Mañana temprano', groupId: 'rutina' },
  { id: 'noche', title: 'Noche', groupId: 'rutina' },
  { id: 'inbox', title: 'Bandeja', groupId: 'ocio' },
  { id: 'otros', title: 'Otros temas' },
];

const TOPIC_GROUPS = [
  { id: 'servicios', title: 'Servicios' },
  { id: 'rutina', title: 'Rutina' },
  { id: 'ocio', title: 'Ocio' },
];

const LONG_TEXT =
  'Este es un texto de varias líneas para probar que la fila crece con el contenido: ' +
  'sin tirador, sin tope de alto y con la etiqueta alineada con la primera línea. ' +
  'Se escribe a la derecha, como los demás campos, y el alto se ajusta al seguir escribiendo. ' +
  'Un último párrafo para asegurar que pasa de cuatro líneas en un celular.';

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

function Selects() {
  const overlay = useOverlay();
  const [single, setSingle] = createSignal<string[]>(['ana']);
  const [multi, setMulti] = createSignal<string[]>(['urgente', 'salud']);
  const [topics, setTopics] = createSignal<string[]>(['luz']);
  const [tags, setTags] = createSignal<string[]>(['casa']);
  const [items, setItems] = createSignal<SelectItem[]>([...TAGS]);
  const [created, setCreated] = createSignal(0);
  const [empty, setEmpty] = createSignal<string[]>([]);
  const [errored, setErrored] = createSignal<string[]>([]);

  return (
    <Scenario
      title="1. Selectores"
      note="Única, múltiple, con grupos y buscador, con agregar y editar o borrar, con error y vacía. Cada cambio queda en la bitácora."
    >
      <Group title="Única" hint="Con tap, elegir cierra la hoja.">
        <SelectRow
          label="Responsable"
          items={PEOPLE}
          selection="single"
          value={single()}
          placeholder="Nadie"
          showLeading
          onChange={(ids) => {
            setSingle(ids);
            logLine(`Responsable → ${ids.join(', ') || 'nadie'}`);
          }}
          sheet={{ noneLabel: 'Nadie' }}
        />
      </Group>

      <Group
        title="Múltiple"
        hint="Confirmar con Aplicar; con max 2, las demás se deshabilitan."
      >
        <SelectRow
          label="Etiquetas"
          items={TAGS}
          selection="multiple"
          value={multi()}
          placeholder="Ninguna"
          maxShown={1}
          sheet={{ max: 2 }}
          onChange={(ids) => {
            setMulti(ids);
            logLine(`Etiquetas → ${ids.join(', ') || 'ninguna'}`);
          }}
        />
      </Group>

      <Group
        title="Con grupos y buscador"
        hint="Más de 5 elementos: aparece el buscador. Busca sin importar mayúsculas ni acentos («musica»)."
      >
        <SelectRow
          label="Temas"
          items={TOPICS}
          groups={TOPIC_GROUPS}
          selection="multiple"
          value={topics()}
          placeholder="Ninguno"
          onChange={(ids) => {
            setTopics(ids);
            logLine(`Temas → ${ids.join(', ') || 'ninguno'}`);
          }}
          sheet={{ ungroupedTitle: 'Varios' }}
        />
      </Group>

      <Group
        title="Con agregar y editar o borrar"
        hint="«Agregar» crea una etiqueta y la deja elegida. Cada fila de la hoja tiene su menú. La lista de items la mantiene quien usa el componente."
      >
        <SelectRow
          label="Etiquetas de la casa"
          items={items()}
          selection="multiple"
          value={tags()}
          placeholder="Ninguna"
          onChange={(ids) => {
            setTags(ids);
            logLine(`Etiquetas de la casa → ${ids.join(', ') || 'ninguna'}`);
          }}
          sheet={{
            create: {
              label: 'Agregar etiqueta',
              run: async () => {
                const n = created() + 1;
                setCreated(n);
                const item = { id: `nueva-${n}`, title: `Nueva ${n}` };
                setItems((list) => [...list, item]);
                logLine(`Agregada: ${item.title}`);
                return item;
              },
            },
            manage: {
              edit: async (id) => {
                // En una app, aquí se abre su hoja de edición.
                const item = items().find((candidate) => candidate.id === id);
                if (!item) return undefined;
                const changed = { ...item, title: `${item.title} (editada)` };
                setItems((list) =>
                  list.map((candidate) =>
                    candidate.id === id ? changed : candidate,
                  ),
                );
                logLine(`Editada: ${changed.title}`);
                return changed;
              },
              remove: async (id) => {
                const ok = await overlay.confirm({
                  title: '¿Eliminar esta etiqueta?',
                  tone: 'danger',
                });
                if (!ok) return false;
                setItems((list) => list.filter((item) => item.id !== id));
                logLine(`Eliminada: ${id}`);
                return true;
              },
            },
          }}
        />
      </Group>

      <Group title="Con error">
        <SelectRow
          label="Personas"
          items={PEOPLE}
          selection="multiple"
          value={errored()}
          placeholder="Elegir…"
          error="Elige al menos una persona"
          onChange={setErrored}
        />
      </Group>

      <Group title="Vacía" hint="Sin elementos: la hoja dice el emptyLabel.">
        <SelectRow
          label="Etiquetas"
          items={[]}
          selection="multiple"
          value={empty()}
          placeholder="Todavía no hay"
          onChange={setEmpty}
          sheet={{ emptyLabel: 'Todavía no hay etiquetas.' }}
        />
      </Group>
    </Scenario>
  );
}

function TextAreas() {
  const [empty, setEmpty] = createSignal('');
  const [long, setLong] = createSignal(LONG_TEXT);
  const [errored, setErrored] = createSignal('');
  return (
    <Scenario
      title="2. Texto de varias líneas"
      note="Alto según el contenido; el error va debajo de la fila."
    >
      <Group title="Notas">
        <TextAreaRow
          label="Vacía"
          value={empty()}
          placeholder="Escribe algo"
          onInput={setEmpty}
        />
        <TextAreaRow label="Larga" value={long()} onInput={setLong} />
        <TextAreaRow
          label="Descripción"
          value={errored()}
          onInput={setErrored}
          error={errored().trim() ? undefined : 'Falta la descripción'}
        />
      </Group>
    </Scenario>
  );
}

function Checks() {
  const [marked, setMarked] = createSignal(true);
  const [unmarked, setUnmarked] = createSignal(false);
  const [errored, setErrored] = createSignal(false);
  return (
    <Scenario
      title="3. Casillas"
      note="La casilla va a la derecha de la fila. Con error, el mensaje va debajo."
    >
      <Group title="Opciones">
        <CheckRow
          label="Marcada"
          checked={marked()}
          onChange={(value) => {
            setMarked(value);
            logLine(`Marcada → ${value}`);
          }}
        />
        <CheckRow
          label="Sin marcar"
          checked={unmarked()}
          onChange={(value) => {
            setUnmarked(value);
            logLine(`Sin marcar → ${value}`);
          }}
        />
        <CheckRow label="Deshabilitada" checked disabled onChange={() => {}} />
        <CheckRow
          label="Acepto los términos"
          checked={errored()}
          error={errored() ? undefined : 'Hay que aceptarlos para seguir'}
          onChange={setErrored}
        />
      </Group>
    </Scenario>
  );
}

export default function SelectsPage() {
  return (
    <div class="pg__long">
      <Selects />
      <TextAreas />
      <Checks />
    </div>
  );
}
