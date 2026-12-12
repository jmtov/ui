import Ellipsis from 'lucide-solid/icons/ellipsis';
import Trash from 'lucide-solid/icons/trash';
import { createSignal, type JSX } from 'solid-js';
import {
  Group,
  IconButton,
  ListRow,
  Row,
  RowSkeleton,
  SwipeRow,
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

function Filas() {
  const [clics, setClics] = createSignal(0);
  return (
    <Scenario
      title="Row"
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

function Listas() {
  return (
    <Scenario title="ListRow" note="Fila con arte; sin onClick es informativa.">
      <div>
        <ListRow
          title="Con subtítulo"
          subtitle="Un subtítulo"
          onClick={() => logLine('fila')}
        />
        <ListRow title="Informativa (sin onClick)" />
        <ListRow title="Sin arte" hideArt subtitle="hideArt" />
        <RowSkeleton itemCount={2} />
      </div>
    </Scenario>
  );
}

function Deslizable() {
  return (
    <Scenario title="SwipeRow" note="Arrastra a un lado.">
      <SwipeRow icon={<Trash />} onTrigger={() => logLine('swipe')}>
        <div class="pg__card" style={{ width: '100%' }}>
          Fila deslizable
        </div>
      </SwipeRow>
    </Scenario>
  );
}

export default function Rows() {
  return (
    <div class="pg__long">
      <Filas />
      <Listas />
      <Deslizable />
    </div>
  );
}
