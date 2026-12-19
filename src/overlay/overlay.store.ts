// Estado de las capas (diálogos, menús): qué hay abierto y en qué orden. Sin
// JSX — quien lo dibuja es OverlayHost.
import { type Component, createSignal, type Owner } from 'solid-js';
import { closeMs, menuCloseMs, snackbarCloseMs } from './overlay.constants';
import type {
  ConfirmLayer,
  ConfirmOptions,
  Layer,
  MenuLayer,
  OverlayApi,
  OverlayStore,
  SheetLayer,
  SnackbarHandle,
  SnackbarLayer,
  SnackbarOptions,
} from './overlay.types';

export interface OverlayStoreConfig {
  // Tope de snackbar abiertos a la vez; sin él (o menor que 1), sin tope.
  maxSnackbars?: () => number | undefined;
}

export function createOverlayStore({
  maxSnackbars,
}: OverlayStoreConfig = {}): OverlayStore {
  const [layers, setLayers] = createSignal<Layer[]>([]);
  let nextId = 0;

  function add(layer: Layer) {
    setLayers((current) => [...current, layer]);
  }

  // La capa deja de estar abierta ya (arranca su animación de salida) y se
  // desmonta cuando esta termina.
  function remove(
    layer: Layer,
    setOpen: (open: boolean) => void,
    ms: number = closeMs(),
  ) {
    setOpen(false);
    setTimeout(
      () => setLayers((current) => current.filter((item) => item !== layer)),
      ms,
    );
  }

  function confirm(
    options: ConfirmOptions,
    owner?: Owner | null,
  ): Promise<boolean> {
    return new Promise((resolve) => {
      const [open, setOpen] = createSignal(true);
      const [pending, setPending] = createSignal(false);

      const layer: ConfirmLayer = {
        kind: 'confirm',
        id: nextId++,
        owner,
        options,
        open,
        pending,
        cancel: () => {
          // mientras corre la acción no se puede abandonar a medias
          if (pending() || !open()) return;
          resolve(false);
          remove(layer, setOpen);
        },
        accept: async () => {
          if (pending() || !open()) return;
          if (options.action) {
            setPending(true);
            try {
              // `false` = no salió bien (y ya se avisó): queda abierto, para
              // reintentar o cancelar. Lo mismo si lanza.
              if ((await options.action()) === false) return;
            } catch (error) {
              console.error(error);
              return;
            } finally {
              setPending(false);
            }
          }
          resolve(true);
          remove(layer, setOpen);
        },
      };
      add(layer);
    });
  }

  function menu(
    anchor: HTMLElement,
    content: MenuLayer['content'],
    owner?: Owner | null,
  ): void {
    const current = layers().find(
      (layer): layer is MenuLayer => layer.kind === 'menu' && layer.open(),
    );
    // un solo menú a la vez: abrir otro cierra el anterior, y tocar de nuevo
    // el mismo botón lo cierra
    current?.cancel();
    if (current?.anchor === anchor) return;

    const [open, setOpen] = createSignal(true);
    const layer: MenuLayer = {
      kind: 'menu',
      id: nextId++,
      owner,
      anchor,
      content,
      open,
      cancel: () => {
        if (!open()) return;
        remove(layer, setOpen, menuCloseMs());
      },
    };
    add(layer);
  }

  function sheet(
    // biome-ignore lint/suspicious/noExplicitAny: heterogéneo por diseño
    component: Component<any>,
    props: object,
    owner?: Owner | null,
  ): Promise<unknown> {
    return new Promise((resolve) => {
      const [open, setOpen] = createSignal(true);
      const close = (result?: unknown) => {
        if (!open()) return;
        resolve(result);
        remove(layer, setOpen);
      };
      const layer: SheetLayer = {
        kind: 'sheet',
        id: nextId++,
        owner,
        component,
        props,
        open,
        close,
        cancel: () => close(),
      };
      add(layer);
    });
  }

  // Lo que hace falta para reutilizar un aviso abierto con la misma `key`.
  const snackbarEntries = new WeakMap<
    SnackbarLayer,
    { handle: SnackbarHandle; reuse: (options: SnackbarOptions) => void }
  >();

  const openSnackbars = () =>
    layers().filter(
      (layer): layer is SnackbarLayer =>
        layer.kind === 'snackbar' && layer.open(),
    );

  function snackbar(
    options: SnackbarOptions,
    owner?: Owner | null,
  ): SnackbarHandle {
    // misma `key` que uno abierto: lo renueva en vez de apilar otro (uno que
    // ya está saliendo no cuenta: se abre uno nuevo)
    if (options.key !== undefined) {
      const existing = openSnackbars().find(
        (layer) => layer.options().key === options.key,
      );
      const entry = existing && snackbarEntries.get(existing);
      if (entry) {
        entry.reuse(options);
        return entry.handle;
      }
    }

    // tope: con el cupo lleno sale el abierto más viejo (con su `onClose`)
    const max = maxSnackbars?.();
    if (max !== undefined && max >= 1) {
      const open = openSnackbars();
      for (const old of open.slice(0, Math.max(0, open.length - max + 1))) {
        old.cancel();
      }
    }

    const [open, setOpen] = createSignal(true);
    const [current, setCurrent] = createSignal(options);
    let timer: ReturnType<typeof setTimeout> | undefined;
    const close = () => {
      if (!open()) return;
      clearTimeout(timer);
      remove(layer, setOpen, snackbarCloseMs());
      // una sola vez: `open()` ya es false, así que un segundo cierre sale arriba
      current().onClose?.();
    };
    const layer: SnackbarLayer = {
      kind: 'snackbar',
      id: nextId++,
      owner,
      options: current,
      open,
      cancel: close,
    };
    // autodescarte: arranca (o se reinicia) con `durationMs`; sin él, no hay
    const schedule = () => {
      clearTimeout(timer);
      const ms = current().durationMs;
      if (ms !== undefined && ms > 0) timer = setTimeout(close, ms);
    };
    const handle: SnackbarHandle = {
      update: (changes) => {
        if (!open()) return;
        setCurrent((previous) => ({ ...previous, ...changes }));
        // solo si cambia la duración: un cambio de texto no alarga el aviso
        if ('durationMs' in changes) schedule();
      },
      close,
    };
    snackbarEntries.set(layer, {
      handle,
      reuse: (next) => {
        setCurrent(() => next);
        schedule();
      },
    });
    add(layer);
    schedule();
    return handle;
  }

  // Los snackbar no son modales: no cuentan como «hay algo abierto».
  const isOpen = () =>
    layers().some((layer) => layer.kind !== 'snackbar' && layer.open());

  // El api ligado a un owner: las capas que abre montan su contenido con el
  // contexto de ese owner (ver `OwnedLayer`). Sin owner, con el del host.
  const forOwner = (owner?: Owner | null): OverlayApi => ({
    isOpen,
    confirm: (options) => confirm(options, owner),
    menu: (anchor, content) => menu(anchor, content, owner),
    sheet: ((component, props) =>
      sheet(component, props, owner)) as OverlayApi['sheet'],
    snackbar: (options) => snackbar(options, owner),
  });

  return { ...forOwner(), layers, forOwner };
}
