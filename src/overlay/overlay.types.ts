import type { Accessor, Component, JSX, Owner } from 'solid-js';
import type { MenuContent } from '../components/actions/Menu/Menu.types';
import type {
  SnackbarAction,
  SnackbarTone,
} from '../components/layers/Snackbar/Snackbar.types';

export interface ConfirmOptions {
  title: string;
  message?: string;
  // rojo (default) para lo que elimina o descarta; 'default' es un botón normal
  tone?: 'default' | 'danger';
  // default "Eliminar" con danger y "Confirmar" con default
  confirmLabel?: string;
  // default "Eliminando…" con danger y "Confirmando…" con default
  pendingLabel?: string;
  // Lo que pasa al confirmar. Si viene, el diálogo queda abierto en estado
  // "pendiente" hasta que termine, y `confirm` resuelve true recién ahí; si
  // falla (lanza, o devuelve `false` tras avisar el error por su cuenta), el
  // diálogo sigue abierto para reintentar o cancelar.
  action?: () => unknown;
}

interface LayerBase {
  id: number;
  // Quien abrió la capa (el owner de su `useOverlay()`): su contenido se monta
  // con el contexto de ese owner. Sin él (se abrió fuera de un componente), con
  // el del host.
  owner?: Owner | null;
  // false desde que se pide cerrar hasta que termina la animación de salida
  open: Accessor<boolean>;
  // lo que pasa con Esc, el scrim o el gesto de cerrar
  cancel: () => void;
}

export interface ConfirmLayer extends LayerBase {
  kind: 'confirm';
  options: ConfirmOptions;
  pending: Accessor<boolean>;
  accept: () => Promise<void>;
}

export interface MenuLayer extends LayerBase {
  kind: 'menu';
  anchor: HTMLElement;
  content: Accessor<MenuContent>;
}

// Lo que recibe el componente de un sheet abierto con `overlay.sheet`, además
// de sus propias props. El componente dibuja su propio Sheet usando
// `open` y `onClose`, y termina con `close(resultado)`.
export interface SheetLayerProps<Result = void> {
  open: boolean;
  onClose: () => void;
  close: (result?: Result) => void;
}

export interface SheetLayer extends LayerBase {
  kind: 'sheet';
  // tipos borrados: el store no sabe de cada sheet, `sheet()` los ata por fuera
  // biome-ignore lint/suspicious/noExplicitAny: heterogéneo por diseño
  component: Component<any>;
  props: object;
  close: (result?: unknown) => void;
}

export interface SnackbarOptions {
  /** Una línea: si no cabe, se desliza. */
  message: string;
  detail?: string;
  icon?: JSX.Element;
  tone?: SnackbarTone;
  action?: SnackbarAction;
  /** Tocar el mensaje lo ejecuta y cierra el aviso (el mensaje pasa a ser un botón). */
  onClick?: () => void;
  /** Se cierra solo tras estos ms, con la animación de salida. Sin él, se queda. */
  durationMs?: number;
  /** Sin la «X» de cerrar. */
  persistent?: boolean;
  closeLabel?: string;
  /** El usuario lo cerró con la «X» (se llama antes que `onClose`). */
  onDismiss?: () => void;
  /**
   * Identifica el aviso: si ya hay uno abierto con la misma `key`, abrir otro
   * no apila; actualiza el existente con estas opciones, reinicia su
   * `durationMs` y devuelve el mismo handle. Uno que ya está saliendo no se
   * reutiliza. Sin `key`, cada llamada abre uno nuevo.
   */
  key?: string;
  /**
   * Se llama una sola vez cuando el aviso se cierra, sea cual sea la causa:
   * `durationMs`, la «X», `onClick`, `handle.close()` o desalojado por el tope
   * (`maxSnackbars`). Va siempre después de `onDismiss` y de `onClick`, y
   * cuando se llama el aviso ya no está abierto (empieza su salida). Usa el
   * `onClose` vigente (el último de `update` o de la renovación por `key`).
   */
  onClose?: () => void;
}

/** Lo que devuelve `overlay.snackbar`: cambiarlo mientras está o cerrarlo. */
export interface SnackbarHandle {
  update: (changes: Partial<SnackbarOptions>) => void;
  close: () => void;
}

export interface SnackbarLayer extends LayerBase {
  kind: 'snackbar';
  options: Accessor<SnackbarOptions>;
}

export type Layer = ConfirmLayer | MenuLayer | SheetLayer | SnackbarLayer;

export interface OverlayApi {
  // true si hay alguna capa abierta (confirmación, menú o sheet). Los
  // snackbar no cuentan: no son modales. Reactivo.
  isOpen: Accessor<boolean>;
  // Abre un aviso que se queda hasta que se cierre (con su «X», con el handle,
  // o por quien lo abrió). No es modal: no tapa la página ni responde a Esc.
  // Puede haber varios a la vez (tope: `maxSnackbars` del OverlayProvider).
  // Con `key`, repetir el aviso lo renueva en vez de apilarlo. Se dibuja en el `SnackbarOutlet` de la app
  // (encima de la barra de navegación, por ejemplo); sin uno, flota abajo.
  snackbar: (options: SnackbarOptions) => SnackbarHandle;
  // Resuelve true si se confirmó, false si se canceló.
  confirm: (options: ConfirmOptions) => Promise<boolean>;
  // Abre el menú colgado de `anchor` (o lo cierra, si ya estaba abierto ahí).
  // `content` es un getter: el menú refleja cambios mientras está abierto.
  menu: (anchor: HTMLElement, content: Accessor<MenuContent>) => void;
  // Abre un sheet y resuelve con lo que pase a `close(resultado)`, o con
  // undefined si se cierra sin resultado (Esc, scrim, arrastre). El estado del
  // sheet vive en su componente: se monta al abrir y se desmonta al cerrar, así
  // que cada apertura arranca limpia y nadie le resetea el estado desde afuera.
  // `props` son las del componente. Lo reactivo se pasa como getters del
  // objeto (`{ get filters() { return filters(); } }`) o como funciones, según
  // la prop. Los callbacks con parámetros se anotan (`async (x: Tipo) => …`):
  // sin tipo, TypeScript infiere mal las props desde el componente.
  sheet: <Result, Props extends object>(
    component: (props: Props & SheetLayerProps<Result>) => JSX.Element,
    props: Props,
  ) => Promise<Result | undefined>;
}

export interface OverlayStore extends OverlayApi {
  layers: Accessor<Layer[]>;
  // El mismo api, con las capas que abra ligadas a `owner`.
  forOwner: (owner?: Owner | null) => OverlayApi;
}
