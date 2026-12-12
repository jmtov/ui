import CalendarPlus from 'lucide-solid/icons/calendar-plus';
import FolderOpen from 'lucide-solid/icons/folder-open';
import Inbox from 'lucide-solid/icons/inbox';
import ListMusic from 'lucide-solid/icons/list-music';
import Plus from 'lucide-solid/icons/plus';
import Receipt from 'lucide-solid/icons/receipt';
import Users from 'lucide-solid/icons/users';
import type { JSX } from 'solid-js';
import {
  Avatar,
  EmptyState,
  GridItemSkeleton,
  RowSkeleton,
  SectionTitle,
  Skeleton,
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
      title="1. Avatar"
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
      title="2. EmptyState"
      note="Normal: ícono, descripción y acción. Compacto: ícono y acción a los lados; sin ícono, la acción va a la derecha. Angosto (<640px): la acción baja."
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
      title="3. SectionTitle"
      note="Simple, con ícono y contador, con contador en 0, y como h3 (el nivel de la página lo decide quien lo usa)."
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
    </Scenario>
  );
}

function Huesos() {
  return (
    <Scenario
      title="4. Skeleton"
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
      <strong>GridItemSkeleton</strong>
      <GridItemSkeleton itemCount={3} aspectRatio="2 / 3" />
    </Scenario>
  );
}

export default function Pieces() {
  return (
    <div class="pg__long">
      <Avatares />
      <Vacios />
      <Titulos />
      <Huesos />
    </div>
  );
}
