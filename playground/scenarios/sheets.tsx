import Undo from 'lucide-solid/icons/undo-2';
import { createSignal, For, type JSX, Show } from 'solid-js';
import {
  Button,
  PopoverMenu,
  Sheet,
  type SheetLayerProps,
  sheetCloseMs,
  showToast,
  useOverlay,
} from '../../src';
import { logLine } from '../log';

const ROWS = Array.from({ length: 12 }, (_, i) => `Campo ${i + 1}`);
const COLORS = Array.from({ length: 12 }, (_, i) => `Color ${i + 1}`);
const MAX_LEVELS = 5;

function Scenario(props: {
  title: string;
  note: string;
  children: JSX.Element;
}) {
  return (
    <div class="pg__card">
      <strong>{props.title}</strong>
      <p class="pg__muted">{props.note}</p>
      <div class="pg__row">{props.children}</div>
    </div>
  );
}

function Basic() {
  const [open, setOpen] = createSignal(false);
  const [taps, setTaps] = createSignal(0);
  return (
    <Scenario
      title="1. Básica"
      note="Cierra con el velo, Esc o arrastrando la cabecera. «Contar» responde mientras la hoja todavía baja."
    >
      <Button onClick={() => setOpen(true)}>Abrir</Button>
      <Button onClick={() => setTaps((n) => n + 1)}>Contar: {taps()}</Button>
      <Sheet
        open={open()}
        onClose={() => setOpen(false)}
        title="Hoja simple"
        subtitle="Con subtítulo"
      >
        <div class="pg__inset">
          <p>Contenido corto.</p>
          <Button onClick={() => setOpen(false)}>Cerrar</Button>
        </div>
      </Sheet>
    </Scenario>
  );
}

function Chosen(props: { name: string } & SheetLayerProps<string>) {
  return (
    <Sheet open={props.open} onClose={props.onClose} title={props.name}>
      <div class="pg__inset">
        <Button onClick={() => props.close('ok')}>Listo</Button>
      </div>
    </Sheet>
  );
}

function Floating() {
  const overlay = useOverlay();
  const [open, setOpen] = createSignal(false);
  const openFromMenu = async (name: string) => {
    const result = await overlay.sheet(Chosen, { name });
    logLine(`overlay.sheet → ${String(result)}`);
  };
  return (
    <Scenario
      title="2. Cosas encima y desde un menú"
      note="Dentro: menú, confirmación, snackbar, toast y tooltip. Los tres puntos de fuera abren una hoja mientras el menú se cierra."
    >
      <Button onClick={() => setOpen(true)}>Abrir</Button>
      <PopoverMenu
        label="Abrir desde menú"
        options={[
          { label: 'Editar', onSelect: () => openFromMenu('Editar') },
          { label: 'Compartir', onSelect: () => openFromMenu('Compartir') },
        ]}
      />
      <Sheet
        open={open()}
        onClose={() => setOpen(false)}
        title="Con cosas encima"
        headerRight={
          <PopoverMenu
            label="Más"
            options={[{ label: 'Uno', onSelect: () => logLine('menú: uno') }]}
          />
        }
      >
        <div class="pg__row pg__inset">
          <Button
            onClick={async () => {
              const ok = await overlay.confirm({ title: '¿Borrar?' });
              logLine(`confirm → ${ok}`);
            }}
          >
            Confirmar
          </Button>
          <Button
            onClick={() =>
              overlay.snackbar({
                message: 'Guardado',
                action: {
                  label: 'Deshacer',
                  icon: <Undo />,
                  onClick: () => logLine('snackbar: deshacer'),
                },
              })
            }
          >
            Snackbar
          </Button>
          <Button onClick={() => showToast('Aviso breve')}>Toast</Button>
          <Button label="Esto es un tooltip">Ayuda</Button>
        </div>
      </Sheet>
    </Scenario>
  );
}

function LongForm() {
  const [open, setOpen] = createSignal(false);
  return (
    <Scenario
      title="3. Pantalla completa y teclado"
      note="Tocar un campo no hace saltar la hoja, se llega al último sobre el teclado y el scroll no mueve la página."
    >
      <Button onClick={() => setOpen(true)}>Abrir</Button>
      <Sheet
        open={open()}
        onClose={() => setOpen(false)}
        title="Formulario"
        autofocus={false}
        fullScreen
      >
        <div class="pg__long pg__inset">
          <For each={ROWS}>
            {(row) => (
              <label class="pg__row">
                <span>{row}</span>
                <input type="text" style={{ padding: '0.75rem' }} />
              </label>
            )}
          </For>
          <Button onClick={() => setOpen(false)}>Guardar</Button>
        </div>
      </Sheet>
    </Scenario>
  );
}

function EdgeToEdgeRow() {
  const [open, setOpen] = createSignal(false);
  return (
    <Scenario
      title="4. Fila de orilla a orilla"
      note="El texto pone su margen; la fila lo lleva por dentro y al deslizar llega hasta las orillas."
    >
      <Button onClick={() => setOpen(true)}>Abrir</Button>
      <Sheet
        open={open()}
        onClose={() => setOpen(false)}
        title="Fila deslizable"
      >
        <p class="pg__inset">Colores</p>
        <div
          class="pg__inset"
          style={{
            display: 'flex',
            gap: 'var(--space-3)',
            'overflow-x': 'auto',
          }}
        >
          <For each={COLORS}>{(color) => <Button>{color}</Button>}</For>
        </div>
      </Sheet>
    </Scenario>
  );
}

/** Cada nivel monta el siguiente dentro; los de arriba, más bajos. */
function Level(props: { depth: number; open: boolean; onClose: () => void }) {
  const [next, setNext] = createSignal(false);
  const rows = () => COLORS.slice(0, MAX_LEVELS - props.depth);
  return (
    <Sheet
      open={props.open}
      onClose={props.onClose}
      title={`Hoja ${props.depth} de ${MAX_LEVELS}`}
      headerRight={
        <PopoverMenu
          label="Más"
          options={[
            {
              label: `Desde la ${props.depth}`,
              onSelect: () => logLine(`menú: hoja ${props.depth}`),
            },
          ]}
        />
      }
    >
      <div class="pg__long pg__inset">
        <Show when={props.depth < MAX_LEVELS}>
          <Button onClick={() => setNext(true)}>Abrir otra</Button>
          <Level
            depth={props.depth + 1}
            open={next()}
            onClose={() => setNext(false)}
          />
        </Show>
        <For each={rows()}>{(row) => <div class="pg__card">{row}</div>}</For>
      </div>
    </Sheet>
  );
}

function Stacked() {
  const [open, setOpen] = createSignal(false);
  return (
    <Scenario
      title="5. Una sobre otra, hasta cinco"
      note="Cada una entra y sale animada, las de abajo siguen abiertas y Esc o el velo cierran una a la vez."
    >
      <Button onClick={() => setOpen(true)}>Abrir</Button>
      <Level depth={1} open={open()} onClose={() => setOpen(false)} />
    </Scenario>
  );
}

/** Casos que se rompieron alguna vez en una app. */
function Edges() {
  const [selected, setSelected] = createSignal<string | null>(null);
  const [want, setWant] = createSignal(false);
  const [mounted, setMounted] = createSignal(false);
  const [quick, setQuick] = createSignal(false);
  let timer: ReturnType<typeof setTimeout> | undefined;
  const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
  const openMounted = () => {
    clearTimeout(timer);
    setMounted(true);
    setWant(true);
  };
  const closeMounted = () => {
    setWant(false);
    clearTimeout(timer);
    timer = setTimeout(() => setMounted(false), sheetCloseMs());
  };
  return (
    <Scenario
      title="6. Casos límite"
      note="Al cerrar, la hoja sale con su contenido aunque el padre lo vacíe o la desmonte. Abrir y cerrar rápido no la deja a medias."
    >
      <Button onClick={() => setSelected('Luz Espejo')}>Padre que vacía</Button>
      <Button onClick={openMounted}>Montada solo abierta</Button>
      <Button
        onClick={async () => {
          setQuick(true);
          await wait(250);
          setQuick(false);
          await wait(150);
          setQuick(true);
        }}
      >
        Abrir, cerrar y reabrir
      </Button>
      <Sheet
        open={selected() != null}
        onClose={() => setSelected(null)}
        title={selected() ?? ''}
      >
        <Show when={selected()}>
          {(name) => <p class="pg__inset">Detalle de {name()}</p>}
        </Show>
      </Sheet>
      <Show when={mounted()}>
        <Sheet open={want()} onClose={closeMounted} title="Se desmonta">
          <p class="pg__inset">Se desmonta tras la salida.</p>
        </Sheet>
      </Show>
      <Sheet open={quick()} onClose={() => setQuick(false)} title="Reabierta">
        <p class="pg__inset">Debe quedar abierta.</p>
      </Sheet>
    </Scenario>
  );
}

export default function Sheets() {
  return (
    <div class="pg__long">
      <Basic />
      <Floating />
      <LongForm />
      <EdgeToEdgeRow />
      <Stacked />
      <Edges />
    </div>
  );
}
