// Prototipo de la hoja sobre `<dialog>`: los cuatro casos que decide la base.
import Undo from 'lucide-solid/icons/undo-2';
import { createSignal, For, type JSX } from 'solid-js';
import {
  Button,
  PopoverMenu,
  type SheetLayerProps,
  showToast,
  useOverlay,
} from '../../src';
import Sheet from '../../src/components/Sheet/Sheet';
import { logLine } from '../log';

const ROWS = Array.from({ length: 12 }, (_, i) => `Campo ${i + 1}`);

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

/** 1. La salida no deja la página inerte. */
function Exit() {
  const [open, setOpen] = createSignal(false);
  const [taps, setTaps] = createSignal(0);
  return (
    <Scenario
      title="1. Salida sin bloquear"
      note="Cierra (velo, Esc o arrastre) y toca «Contar» mientras la hoja todavía baja."
    >
      <Button onClick={() => setOpen(true)}>Abrir dialog</Button>
      <Button onClick={() => setTaps((n) => n + 1)}>Contar: {taps()}</Button>
      <Sheet open={open()} onClose={() => setOpen(false)} title="Hoja dialog">
        <p>Contenido corto.</p>
        <Button onClick={() => setOpen(false)}>Cerrar</Button>
      </Sheet>
    </Scenario>
  );
}

/** 2. Lo que flota encima se ve y se puede tocar. */
function Floating() {
  const overlay = useOverlay();
  const [open, setOpen] = createSignal(false);
  return (
    <Scenario
      title="2. Cosas flotando encima"
      note="Dentro de la hoja: menú, confirmación, snackbar (con acción), toast y tooltip (pasa el cursor o deja el dedo sobre «Ayuda»). Esc cierra primero lo de arriba."
    >
      <Button onClick={() => setOpen(true)}>Abrir dialog</Button>
      <Sheet
        open={open()}
        onClose={() => setOpen(false)}
        title="Con cosas encima"
        headerRight={
          <PopoverMenu
            label="Más"
            options={[
              { label: 'Uno', onSelect: () => logLine('menú: uno') },
              { label: 'Dos', onSelect: () => logLine('menú: dos') },
            ]}
          />
        }
      >
        <div class="pg__row">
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

function Chosen(props: { name: string } & SheetLayerProps<string>) {
  return (
    <Sheet open={props.open} onClose={props.onClose} title={props.name}>
      <Button onClick={() => props.close('ok')}>Listo</Button>
    </Sheet>
  );
}

/** 3. Abrir una hoja desde un menú que se está cerrando. */
function FromMenu() {
  const overlay = useOverlay();
  const open = async (name: string) => {
    const result = await overlay.sheet(Chosen, { name });
    logLine(`desde menú → ${String(result)}`);
  };
  return (
    <Scenario
      title="3. Hoja desde un menú"
      note="Elige una opción: la hoja se abre mientras el menú se cierra y debe salir con su contenido."
    >
      <PopoverMenu
        label="Abrir desde menú"
        options={[
          { label: 'Editar', onSelect: () => open('Editar') },
          { label: 'Compartir', onSelect: () => open('Compartir') },
        ]}
      />
    </Scenario>
  );
}

/** 4. Teclado y arrastre en iPhone. */
function Keyboard() {
  const [open, setOpen] = createSignal(false);
  return (
    <Scenario
      title="4. Teclado y arrastre (iPhone)"
      note="Tocar un campo no hace saltar la hoja, se llega al último sobre el teclado, y el asa arrastra para cerrar."
    >
      <Button onClick={() => setOpen(true)}>Abrir dialog</Button>
      <Sheet
        open={open()}
        onClose={() => setOpen(false)}
        title="Formulario"
        autofocus={false}
        fullScreen
      >
        <div class="pg__long">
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

/** Una hoja encima de otra, con un menú en la de arriba. */
function Stacked() {
  const [outer, setOuter] = createSignal(false);
  const [inner, setInner] = createSignal(false);
  return (
    <Scenario
      title="5. Hoja dentro de otra"
      note="La de arriba anima entrada y salida, la de abajo sigue abierta, y Esc cierra una a la vez."
    >
      <Button onClick={() => setOuter(true)}>Abrir dialog</Button>
      <Sheet
        open={outer()}
        onClose={() => setOuter(false)}
        title="Primera"
        fullScreen
      >
        <Button onClick={() => setInner(true)}>Abrir otra</Button>
        <Sheet
          open={inner()}
          onClose={() => setInner(false)}
          title="Segunda"
          headerRight={
            <PopoverMenu
              label="Más de la segunda"
              options={[
                { label: 'Tres', onSelect: () => logLine('menú: tres') },
              ]}
            />
          }
        >
          <p>Encima de la primera.</p>
        </Sheet>
      </Sheet>
    </Scenario>
  );
}

export default function DialogSheets() {
  return (
    <>
      <h2 class="pg__heading">Prototipo con dialog</h2>
      <Exit />
      <Floating />
      <FromMenu />
      <Keyboard />
      <Stacked />
    </>
  );
}
