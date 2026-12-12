import Check from 'lucide-solid/icons/check';
import Hash from 'lucide-solid/icons/hash';
import House from 'lucide-solid/icons/house';
import Music from 'lucide-solid/icons/list-music';
import Search from 'lucide-solid/icons/search';
import Settings from 'lucide-solid/icons/settings';
import Trash from 'lucide-solid/icons/trash';
import { createSignal, type JSX } from 'solid-js';
import {
  Button,
  Chip,
  GridItem,
  GridItemSkeleton,
  IconButton,
  ItemGrid,
  ListRow,
  NavBar,
  RowSkeleton,
  ScreenHeader,
  SearchInput,
  SnackbarOutlet,
  StatusChip,
  SwipeRow,
  showToast,
  Tabs,
  TextMarquee,
  Toast,
  useOverlay,
} from '../../src';
import { logLine } from '../log';

function Group(props: { title: string; children: JSX.Element }) {
  return (
    <div class="pg__card">
      <strong>{props.title}</strong>
      <div class="pg__row">{props.children}</div>
    </div>
  );
}

export default function Components() {
  const overlay = useOverlay();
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
    <div class="pg__long">
      <Group title="Button · variantes">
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
      </Group>
      <Group title="Button · tamaños">
        <Button size="xs">xs</Button>
        <Button size="sm">sm</Button>
        <Button size="md">md</Button>
      </Group>
      <Group title="IconButton · tamaños y variantes">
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
      </Group>
      <Group title="Chip y StatusChip">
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
      </Group>
      <Group title="SearchInput">
        <SearchInput value={query()} onInput={setQuery} placeholder="Buscar…" />
      </Group>
      <Group title="NavBar">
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
      </Group>
      <Group title="Tabs">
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
      </Group>
      <Group title="Tabs con contenido (estado propio · altura animada)">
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
      </Group>
      <Group title="ListRow · RowSkeleton">
        <div style={{ width: '100%' }}>
          <ListRow
            title="Con subtítulo"
            subtitle="Un subtítulo"
            onClick={() => logLine('fila')}
          />
          <ListRow title="Informativa (sin onClick)" />
          <ListRow title="Sin arte" hideArt subtitle="hideArt" />
          <RowSkeleton itemCount={2} />
        </div>
      </Group>
      <Group title="GridItem · GridItemSkeleton">
        <div style={{ width: '100%' }}>
          <GridItemSkeleton itemCount={3} aspectRatio="2 / 3" />
          <ItemGrid>
            <GridItem
              title="Póster"
              subtitle="2 / 3"
              aspectRatio="2 / 3"
              onClick={() => logLine('celda')}
            />
          </ItemGrid>
        </div>
      </Group>
      <Group title="Snackbar">
        <Button
          onClick={() =>
            overlay.snackbar({
              icon: <House />,
              message: 'Sin conexión',
              detail: 'Lo que anotes se guarda en este dispositivo.',
              action: {
                label: 'Reintentar',
                icon: <Check />,
                onClick: () => logLine('snackbar: reintentar'),
              },
              onDismiss: () => logLine('snackbar: cerrado con la X'),
            })
          }
        >
          Abrir
        </Button>
        <Button
          onClick={() =>
            overlay.snackbar({
              tone: 'danger',
              icon: <Trash />,
              message:
                'Un mensaje largo que no cabe en el ancho del aviso y se desliza',
              detail:
                'Y un detalle largo que tampoco cabe y se desliza con el mismo ritmo',
            })
          }
        >
          Abrir largo
        </Button>
        {/* dónde se dibujan: fijo abajo, como encima de una barra de navegación */}
        <SnackbarOutlet class="pg__snackbars" />
      </Group>
      <Group title="TextMarquee">
        <div style={{ width: '12rem' }}>
          <TextMarquee text="Cabe en el ancho: queda quieto" />
          <TextMarquee text="Este texto no cabe en el ancho y se desliza en loop con una pausa entre vueltas" />
        </div>
      </Group>
      <Group title="Toast">
        <Button onClick={() => showToast('Agregada a la lista')}>Info</Button>
        <Button onClick={() => showToast('No se pudo conectar', 'error')}>
          Error
        </Button>
        <Toast />
      </Group>
      <Group title="SwipeRow (arrastra a un lado)">
        <SwipeRow icon={<Trash />} onTrigger={() => logLine('swipe')}>
          <div class="pg__card" style={{ width: '100%' }}>
            Fila deslizable
          </div>
        </SwipeRow>
      </Group>
      <Group title="ScreenHeader">
        <div style={{ width: '100%' }}>
          <ScreenHeader title="Detalle" onBack={() => logLine('volver')} />
          <ScreenHeader title="Biblioteca" size="lg" />
        </div>
      </Group>
    </div>
  );
}
