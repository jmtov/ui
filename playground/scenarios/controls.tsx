import Check from 'lucide-solid/icons/check';
import Hash from 'lucide-solid/icons/hash';
import Heart from 'lucide-solid/icons/heart';
import House from 'lucide-solid/icons/house';
import Music from 'lucide-solid/icons/list-music';
import Search from 'lucide-solid/icons/search';
import Settings from 'lucide-solid/icons/settings';
import Star from 'lucide-solid/icons/star';
import Trash from 'lucide-solid/icons/trash';
import { createSignal, For, type JSX } from 'solid-js';
import {
  Button,
  Checkbox,
  Chip,
  ChipGroup,
  ColorPicker,
  FileInput,
  IconButton,
  IconPicker,
  NavBar,
  PickerInput,
  SearchInput,
  SegmentedControl,
  Slider,
  StatusChip,
  Switch,
  type SwitchTone,
  Tabs,
  TextArea,
} from '../../src';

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

function Card(props: { title: string; children: JSX.Element }) {
  return (
    <div class="pg__card">
      <strong>{props.title}</strong>
      <div class="pg__row">{props.children}</div>
    </div>
  );
}

const TONES: SwitchTone[] = [
  'default',
  'accent',
  'success',
  'warning',
  'danger',
];
const COLOR_OPTIONS = [
  { id: 'rojo', color: '#e5484d', name: 'Rojo' },
  { id: 'azul', color: '#3e63dd', name: 'Azul' },
];
const ICON_OPTIONS = [
  { id: 'estrella', icon: Star, name: 'Estrella' },
  { id: 'corazon', icon: Heart, name: 'Corazón' },
];
const SEGMENT_OPTIONS = [
  { id: 'dia', name: 'Día' },
  { id: 'mes', name: 'Mes' },
];
const CHIP_OPTIONS = [
  { id: 'a', name: 'A' },
  { id: 'b', name: 'B' },
];

// La etiqueta va arriba, a mano: el control suelto no trae ninguna.
function Loose(props: { label: string; children: JSX.Element }) {
  return (
    <div class="pg__loose">
      <span class="pg__muted">{props.label}</span>
      {props.children}
    </div>
  );
}

function Controls() {
  const [level, setLevel] = createSignal<number | undefined>(undefined);
  const [on, setOn] = createSignal(true);
  const [dropped, setDropped] = createSignal<{
    name: string;
    size: number;
  } | null>(null);
  const [color, setColor] = createSignal('rojo');
  const [icon, setIcon] = createSignal('estrella');
  const [segment, setSegment] = createSignal('dia');
  const [chips, setChips] = createSignal<string[]>(['a']);
  const [day, setDay] = createSignal('2026-03-04');
  const [note, setNote] = createSignal('Texto suelto');
  return (
    <Scenario
      title="Controles de formulario, sueltos"
      note="Cada control fuera de su fila: sin etiqueta propia; la etiqueta va arriba, a mano."
    >
      <div class="pg__loose-list">
        <Loose label="Casilla: cinco tonos, marcada y sin marcar">
          <div class="pg__row">
            <For each={TONES}>
              {(tone) => (
                <>
                  <Checkbox
                    checked
                    tone={tone}
                    onChange={() => {}}
                    aria-label={`Casilla ${tone}`}
                  />
                  <Checkbox
                    checked={false}
                    tone={tone}
                    onChange={() => {}}
                    aria-label={`Casilla ${tone} sin marcar`}
                  />
                </>
              )}
            </For>
          </div>
        </Loose>
        <Loose label="Interruptor: cinco tonos, encendido y apagado">
          <div class="pg__row">
            <For each={TONES}>
              {(tone) => (
                <>
                  <Switch
                    checked
                    tone={tone}
                    onChange={() => {}}
                    aria-label={`Interruptor ${tone}`}
                  />
                  <Switch
                    checked={false}
                    tone={tone}
                    onChange={() => {}}
                    aria-label={`Interruptor ${tone} apagado`}
                  />
                </>
              )}
            </For>
          </div>
        </Loose>
        <Loose label="Interruptor interactivo">
          <Switch checked={on()} onChange={setOn} aria-label="Avisos" />
        </Loose>
        <Loose label="Deslizador (sin valor hasta el primer toque)">
          <Slider
            value={level()}
            onChange={setLevel}
            ends={['Nada', 'Mucho']}
            aria-label="Nivel"
          />
        </Loose>
        <Loose label="Muestras de color">
          <ColorPicker
            options={COLOR_OPTIONS}
            value={color()}
            onChange={setColor}
            aria-label="Color"
          />
        </Loose>
        <Loose label="Cuadrícula de íconos con nombre">
          <IconPicker
            options={ICON_OPTIONS}
            value={icon()}
            onChange={setIcon}
            showNames
            aria-label="Ícono"
          />
        </Loose>
        <Loose label="Opciones pegadas">
          <SegmentedControl
            options={SEGMENT_OPTIONS}
            value={segment()}
            onChange={setSegment}
            aria-label="Vista"
          />
        </Loose>
        <Loose label="Pastillas de selección múltiple">
          <ChipGroup
            options={CHIP_OPTIONS}
            value={chips()}
            onChange={setChips}
            aria-label="Temas"
          />
        </Loose>
        <Loose label="Fecha (texto, con el selector nativo encima)">
          <PickerInput
            type="date"
            text={day()}
            value={day()}
            onInput={setDay}
            aria-label="Fecha"
          />
        </Loose>
        <Loose label="Texto de varias líneas">
          <TextArea value={note()} onInput={setNote} aria-label="Nota" />
          <TextArea
            boxed
            rows={3}
            value={note()}
            onInput={setNote}
            aria-label="Texto libre"
            placeholder="Texto libre…"
          />
        </Loose>
        <Loose label="Archivo">
          <FileInput
            zoneHint="Hasta 5 MB"
            onFile={() => {}}
            aria-label="Archivo"
          />
        </Loose>
        <Loose label="Archivo (zona para soltar)">
          <FileInput
            variant="dropzone"
            file={dropped()}
            onFile={(f) => setDropped({ name: f.name, size: f.size })}
            hint="Word (.docx), Markdown (.md) o JSON"
            aria-label="Archivo"
          />
        </Loose>
      </div>
    </Scenario>
  );
}

function Actions() {
  const [chip, setChip] = createSignal(true);
  const [query, setQuery] = createSignal('');
  const [tab, setTab] = createSignal(0);
  const [period, setPeriod] = createSignal('day');
  const [view, setView] = createSignal('marks');
  const tabs = [
    { label: 'Inicio', icon: House },
    { label: 'Música', icon: Music },
    { label: 'Ajustes', icon: Settings },
  ];
  return (
    <>
      <Card title="Button · variantes">
        <Button>Outline</Button>
        <Button variant="solid">Solid</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="ghost" pressed>
          Ghost activo
        </Button>
        <Button tone="accent">Accent</Button>
        <Button tone="success">Success</Button>
        <Button tone="warning">Warning</Button>
        <Button tone="danger" icon={Trash}>
          Eliminar
        </Button>
        <Button disabled>Deshabilitado</Button>
      </Card>
      <Card title="Button · tamaños">
        <Button size="xs">xs</Button>
        <Button size="sm">sm</Button>
        <Button size="md">md</Button>
      </Card>
      <Card title="IconButton · tamaños y variantes">
        <IconButton label="xxs" size="xxs" variant="filled" icon={Search} />
        <IconButton label="xs" size="xs" variant="filled" icon={Search} />
        <IconButton label="sm" size="sm" variant="filled" icon={Search} />
        <IconButton label="md" size="md" variant="filled" icon={Search} />
        <IconButton label="lg" size="lg" variant="filled" icon={Search} />
        <IconButton label="ghost" size="md" variant="ghost" icon={Search} />
        <IconButton
          label="activo"
          size="md"
          variant="filled"
          pressed
          icon={Search}
        />
      </Card>
      <Card title="Chip y StatusChip">
        <Chip active={chip()} onClick={() => setChip(!chip())}>
          Seleccionable
        </Chip>
        <Chip>Apagado</Chip>
        <Chip
          size="md"
          icon={<Check />}
          active={chip()}
          onClick={() => setChip(!chip())}
        >
          Mediano
        </Chip>
        <StatusChip>default</StatusChip>
        <StatusChip tone="subtle">subtle</StatusChip>
        <StatusChip tone="ok">ok</StatusChip>
        <StatusChip tone="warn">warn</StatusChip>
        <StatusChip tone="bad" label="Sensor">
          bad
        </StatusChip>
      </Card>
      <Card title="SearchInput">
        <SearchInput value={query()} onInput={setQuery} placeholder="Buscar…" />
      </Card>
      <Card title="NavBar">
        <NavBar
          label="Principal"
          tabs={tabs.map((t, i) => ({
            ...t,
            active: tab() === i,
            onSelect: () => setTab(i),
          }))}
        />
        <NavBar
          label="Solo íconos"
          showLabels={false}
          tabs={tabs.map((t, i) => ({
            ...t,
            active: tab() === i,
            onSelect: () => setTab(i),
          }))}
        />
      </Card>
      <Card title="Tabs">
        <div style={{ width: '100%' }}>
          <Tabs
            label="Periodo"
            tabs={[
              { key: 'day', name: 'Día' },
              { key: 'week', name: 'Semana' },
              { key: 'month', name: 'Mes' },
            ]}
            active={period()}
            onSelect={setPeriod}
          />
        </div>
        <Tabs
          compact
          label="Vista"
          tabs={[
            { key: 'marks', name: 'Marcas', icon: Check },
            { key: 'amounts', name: 'Cantidades', icon: Hash },
          ]}
          active={view()}
          onSelect={setView}
        />
      </Card>
      <Card title="Tabs con contenido (estado propio · altura animada)">
        <div style={{ width: '100%' }}>
          <Tabs
            compact
            label="Biblioteca"
            tabs={[
              { key: 'movies', name: 'Películas' },
              { key: 'series', name: 'Series' },
            ]}
          >
            {(active) => (
              <div class="pg__card">
                {active() === 'movies'
                  ? 'Contenido corto'
                  : 'Contenido más largo: cambia el alto de la zona, y el cambio se anima en vez de saltar.'}
              </div>
            )}
          </Tabs>
        </div>
        <div style={{ width: '100%' }}>
          <Tabs
            allowDeselect
            label="Secciones"
            tabs={[
              { key: 'a', name: 'Debug' },
              { key: 'b', name: 'Comidas' },
            ]}
          >
            {(active) => <div class="pg__card">Abierta: {active() ?? '—'}</div>}
          </Tabs>
        </div>
      </Card>
    </>
  );
}

export default function ControlsPage() {
  return (
    <div class="pg__long">
      <Actions />
      <Controls />
    </div>
  );
}
