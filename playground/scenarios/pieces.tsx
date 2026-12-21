import CalendarPlus from 'lucide-solid/icons/calendar-plus';
import Check from 'lucide-solid/icons/check';
import FolderOpen from 'lucide-solid/icons/folder-open';
import House from 'lucide-solid/icons/house';
import Inbox from 'lucide-solid/icons/inbox';
import ListMusic from 'lucide-solid/icons/list-music';
import Plus from 'lucide-solid/icons/plus';
import Receipt from 'lucide-solid/icons/receipt';
import Trash from 'lucide-solid/icons/trash';
import Users from 'lucide-solid/icons/users';
import { createSignal, type JSX } from 'solid-js';
import {
  AttentionDot,
  Avatar,
  Button,
  Dot,
  EmptyState,
  GridItem,
  GridItemSkeleton,
  Group,
  IconButton,
  ItemGrid,
  RowSkeleton,
  SafeArea,
  ScreenHeader,
  SectionTitle,
  Skeleton,
  SnackbarOutlet,
  showToast,
  TextMarquee,
  Toast,
  useElementSize,
  useOverlay,
} from '../../src';
import { logLine } from '../log';

// Una imagen válida, sin red: un cuadrado con una silueta.
const FOTO = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="#0a6a85"/><circle cx="32" cy="24" r="12" fill="#fff"/><path d="M10 64c4-14 12-20 22-20s18 6 22 20z" fill="#fff"/></svg>',
)}`;

// Una URL que no es imagen: el navegador la rechaza y el Avatar cae a las iniciales.
const FOTO_ROTA = '/no-existe.png';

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

function Avatares() {
  return (
    <Scenario
      title="Avatar"
      note="Sin imagen, muestra las iniciales (la @ no cuenta). Con una imagen rota, cae a las iniciales."
    >
      <div class="pg__row">
        <Avatar name="Ana Pérez" size="xs" />
        <Avatar name="Ana Pérez" size="sm" />
        <Avatar name="Ana Pérez" size="md" />
        <Avatar name="Ana Pérez" size="lg" />
      </div>
      <div class="pg__row">
        <Avatar name="@maria lopez garcia" />
        <Avatar name="Juan" />
        <Avatar name="Ana Pérez" src={FOTO} size="md" />
        <Avatar name="Luis Gómez" src={FOTO_ROTA} size="md" />
      </div>
      <p class="pg__muted">
        Cuarto y quinto: con foto válida y con foto rota (la rota cae a LG).
      </p>
    </Scenario>
  );
}

function Vacios() {
  const onAction = () => logLine('EmptyState: acción tocada');
  return (
    <Scenario
      title="EmptyState"
      note="Normal: ícono, descripción y acción. Compacto: ícono y acción a los lados; sin ícono, la acción va a la derecha. Si no cabe al lado del texto, la acción baja."
    >
      <EmptyState
        icon={Inbox}
        title="Todavía no hay movimientos"
        description="Cuando registres un gasto o un ingreso, aparece aquí."
        action={{ label: 'Registrar', icon: Plus, onClick: onAction }}
      />
      <EmptyState
        compact
        icon={Receipt}
        title="Sin gastos este mes"
        description="Nada que mostrar todavía."
        action={{ label: 'Agregar', icon: Plus, onClick: onAction }}
      />
      <EmptyState
        compact
        icon={FolderOpen}
        title="Sin archivos"
        action={{ label: 'Subir', onClick: onAction }}
      />
      <EmptyState
        compact
        title="Sin eventos próximos"
        description="No hay nada agendado."
        action={{ label: 'Crear evento', onClick: onAction }}
      />
    </Scenario>
  );
}

function Titulos() {
  return (
    <Scenario
      title="SectionTitle"
      note="Simple, con ícono y contador, con contador en 0, como h3 (el nivel de la página lo decide quien lo usa), con acciones (IconButton xs), con acciones en estrecho (el título se corta, no se parte) y en un Group."
    >
      <SectionTitle>Simple</SectionTitle>
      <SectionTitle icon={ListMusic} count={12}>
        Con ícono y contador
      </SectionTitle>
      <SectionTitle icon={Users} count={0}>
        Contador en cero
      </SectionTitle>
      <SectionTitle as="h3" icon={CalendarPlus} count={3}>
        Como h3
      </SectionTitle>
      <SectionTitle
        icon={ListMusic}
        count={3}
        actions={
          <>
            <IconButton label="Añadir" icon={Plus} size="xs" />
            <IconButton label="Quitar" icon={Trash} size="xs" />
          </>
        }
      >
        Con acciones
      </SectionTitle>
      <div style={{ width: '12rem' }}>
        <SectionTitle
          actions={<IconButton label="Añadir" icon={Plus} size="xs" />}
        >
          Un título muy largo que no cabe
        </SectionTitle>
      </div>
      <Group
        title="Group con acciones"
        actions={<IconButton label="Añadir" icon={Plus} size="xs" />}
      >
        <div style={{ padding: 'var(--space-3)' }}>Contenido</div>
      </Group>
      <Group
        bare
        title="Group bare"
        actions={<IconButton label="Añadir" icon={Plus} size="xs" />}
        hint="Sin tarjeta: el contenido es libre y se anida."
      >
        <div style={{ padding: 'var(--space-3)' }}>Contenido libre</div>
        <Group bare title="Bare anidado">
          <div style={{ padding: 'var(--space-3)' }}>Otro nivel</div>
        </Group>
        <Group title="Tarjeta anidada">
          <div style={{ padding: 'var(--space-3)' }}>Fila</div>
          <div style={{ padding: 'var(--space-3)' }}>Fila</div>
        </Group>
      </Group>
    </Scenario>
  );
}

function Huesos() {
  return (
    <Scenario
      title="Skeleton"
      note="Ancho, alto y radio por props (--skeleton-w/h/r). El style de quien lo usa gana sobre ellos."
    >
      <Skeleton width="100%" height="1rem" />
      <Skeleton width="60%" height="0.8rem" />
      <Skeleton width="30%" height="2rem" radius="0.5rem" />
      <Skeleton width="4rem" height="4rem" radius="50%" />
      <Skeleton
        width="8rem"
        height="1.5rem"
        style={{ '--skeleton-w': '5rem' }}
      />
      <p class="pg__muted">
        Último: el style de quien lo usa (5rem) gana sobre width (8rem).
      </p>
      <strong>RowSkeleton</strong>
      <RowSkeleton itemCount={2} />
    </Scenario>
  );
}

// En escritorio `--safe-*` vale 0: se pisa solo en el contenedor del ejemplo.
const NOTCH = {
  '--safe-top': '2.75rem',
  '--safe-right': '1rem',
  '--safe-bottom': '2rem',
  '--safe-left': '1rem',
};

function AreaSegura() {
  const [notch, setNotch] = createSignal(true);
  // Se mide la caja que envuelve al SafeArea: su tamaño incluye el área segura.
  const outer = useElementSize();
  const inner = useElementSize();
  const format = (size: { width: number; height: number }) =>
    `${Math.round(size.width)} × ${Math.round(size.height)} px`;
  return (
    <Scenario
      title="SafeArea · useElementSize"
      note="El borde punteado es el contenedor: el padding del área segura queda entre él y el contenido. La muesca es simulada."
    >
      <div class="pg__row">
        <Button size="sm" onClick={() => setNotch(!notch())}>
          {notch() ? 'Quitar muesca' : 'Simular muesca'}
        </Button>
      </div>
      <div
        ref={outer.ref}
        style={{
          border: 'var(--border-w) dashed var(--border)',
          ...(notch() ? NOTCH : {}),
        }}
      >
        <SafeArea edges={['top', 'right', 'bottom', 'left']}>
          <div
            ref={inner.ref}
            style={{ padding: 'var(--space-3)', background: 'var(--bg)' }}
          >
            <p>Con área segura: {format(outer.size())}</p>
            <p>Contenido: {format(inner.size())}</p>
          </div>
        </SafeArea>
      </div>
    </Scenario>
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

function Grilla() {
  return (
    <Card title="GridItem · GridItemSkeleton">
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
    </Card>
  );
}

function Avisos() {
  const overlay = useOverlay();
  return (
    <>
      <Card title="Snackbar">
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
        <Button
          onClick={() =>
            overlay.snackbar({
              tone: 'success',
              icon: <Check />,
              message: 'Listo: se cierra solo; tócalo para ver',
              durationMs: 4000,
              onClick: () => logLine('snackbar: tocado entero'),
            })
          }
        >
          Éxito, se va solo
        </Button>
        <Button
          onClick={() =>
            overlay.snackbar({
              key: 'guardado',
              tone: 'success',
              icon: <Check />,
              message: 'Guardado (repetir lo renueva, no apila)',
              durationMs: 4000,
              onClose: () => logLine('snackbar: cerrado (onClose)'),
            })
          }
        >
          Con key, se renueva
        </Button>
        {/* dónde se dibujan: fijo abajo, como encima de una barra de navegación */}
        <SnackbarOutlet class="pg__snackbars" />
      </Card>
      <Card title="Toast">
        <Button onClick={() => showToast('Agregada a la lista')}>Info</Button>
        <Button onClick={() => showToast('No se pudo conectar', 'error')}>
          Error
        </Button>
        <Toast />
      </Card>
    </>
  );
}

function Varios() {
  return (
    <>
      <Card title="Dot · AttentionDot">
        <Dot />
        <Dot tone="danger" />
        <Dot tone="success" size="lg" />
        <Dot tone="warning" ring />
        <Dot tone="danger" ping />
        <AttentionDot show>
          <Button>Notificaciones</Button>
        </AttentionDot>
      </Card>
      <Card title="TextMarquee">
        <div style={{ width: '12rem' }}>
          <TextMarquee text="Cabe en el ancho: queda quieto" />
          <TextMarquee text="Este texto no cabe en el ancho y se desliza en loop con una pausa entre vueltas" />
        </div>
      </Card>
      <Card title="ScreenHeader">
        <div style={{ width: '100%' }}>
          <ScreenHeader title="Detalle" onBack={() => logLine('volver')} />
          <ScreenHeader title="Biblioteca" size="lg" />
        </div>
      </Card>
    </>
  );
}

export default function Pieces() {
  return (
    <div class="pg__long">
      <Avatares />
      <Titulos />
      <Vacios />
      <Huesos />
      <Grilla />
      <AreaSegura />
      <Avisos />
      <Varios />
    </div>
  );
}
