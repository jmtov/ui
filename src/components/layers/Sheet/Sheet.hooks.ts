import { type Accessor, createEffect, onCleanup } from 'solid-js';
import { isServer } from 'solid-js/web';
import { FIELDS } from '../../../hooks/useSheetKeyboard/useSheetKeyboard';
import { registerSheet } from '../../../topSheet/topSheet.store';
import { transitionMs } from '../../../transitionMs/transitionMs.utils';

/** Margen sobre la transición antes de cerrar a la fuerza (si no llega `transitionend`). */
const CLOSE_GRACE_MS = 80;

/**
 * La vida del `<dialog>`: `showModal` al abrir y la salida animada. El estado lo
 * marca `data-state` (open | closing). Al empezar a salir deja de ser modal, así
 * la página responde enseguida.
 */
export function useSheetDialog(options: {
  dialog: Accessor<HTMLDialogElement | undefined>;
  open: Accessor<boolean>;
  autofocus: Accessor<boolean>;
  modal: Accessor<boolean>;
  /** Alto del teclado en pantalla; 0 sin él. */
  keyboard: Accessor<number>;
  onClose: () => void;
}) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let unregister: (() => void) | undefined;
  // quien tenía el foco al abrir: se le devuelve al salir
  let opener: HTMLElement | null = null;
  let frame = 0;
  // si el toque en curso empezó en el velo
  let pressedOutside = false;

  /** El campo de la hoja que tiene el foco, si lo hay. */
  const typingIn = (dialog: HTMLDialogElement) => {
    const focused = document.activeElement;
    return focused instanceof HTMLElement &&
      dialog.contains(focused) &&
      focused.matches(FIELDS)
      ? focused
      : undefined;
  };

  const leaveStack = () => {
    unregister?.();
    unregister = undefined;
  };

  function show(dialog: HTMLDialogElement) {
    if (unregister) return; // ya es modal
    // se reabre mientras salía (ya sin modal)
    if (dialog.open) dialog.close();
    delete dialog.dataset.released;
    opener = document.activeElement as HTMLElement | null;
    if (options.modal()) {
      delete dialog.dataset.modeless;
      dialog.showModal();
      unregister = registerSheet(dialog);
    } else {
      // antes de abrir, para que el CSS no llegue a frenar el desplazamiento
      dialog.dataset.modeless = '';
      dialog.show();
      // no es modal: lo que flota no necesita mudarse dentro
      unregister = () => {};
    }
    const field = options.autofocus()
      ? dialog.querySelector<HTMLElement>(FIELDS)
      : null;
    field?.focus({ preventScroll: true });
    // con la hoja fuera de pantalla ya calculada, hay transición
    dialog.getBoundingClientRect();
    frame = requestAnimationFrame(() => {
      if (options.open()) dialog.dataset.state = 'open';
    });
  }

  function finish(dialog: HTMLDialogElement) {
    clearTimeout(timer);
    if (options.open()) return; // se volvió a abrir mientras salía
    if (dialog.open) dialog.close();
    delete dialog.dataset.state;
    delete dialog.dataset.released;
  }

  /** De modal a no modal, para que la salida no bloquee la página. */
  function release(dialog: HTMLDialogElement) {
    // `close()` devuelve el foco y puede mover la página (WebKit)
    const { scrollX, scrollY } = window;
    dialog.dataset.released = '';
    dialog.close();
    dialog.show();
    // `show()` enfoca lo primero de la hoja
    if (opener?.isConnected) opener.focus({ preventScroll: true });
    window.scrollTo({ left: scrollX, top: scrollY, behavior: 'instant' });
  }

  function hide(dialog: HTMLDialogElement) {
    if (!unregister) return;
    leaveStack();
    // el teclado empieza a irse con la hoja, no cuando ella ya salió
    typingIn(dialog)?.blur();
    // Con otra hoja debajo sigue modal: si no, saldría por detrás de ella.
    const modals = 'dialog[open]:not([data-modeless])';
    const modeless = dialog.dataset.modeless !== undefined;
    const alone = document.querySelectorAll(modals).length === 1;
    if (alone && !modeless) {
      release(dialog);
      // reabierto no tiene de dónde transicionar (Chromium saltaba al final):
      // primero se calcula abierto y recién después sale
      dialog.getBoundingClientRect();
    }
    dialog.dataset.state = 'closing';
    const ms = transitionMs(dialog);
    if (ms <= 0) finish(dialog);
    else timer = setTimeout(() => finish(dialog), ms + CLOSE_GRACE_MS);
  }

  createEffect(() => {
    const dialog = options.dialog();
    if (!dialog) return;
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    if (options.open()) show(dialog);
    else hide(dialog);
  });
  if (!isServer) {
    onCleanup(() => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      leaveStack();
      const dialog = options.dialog();
      if (dialog?.open) dialog.close();
    });
  }

  return {
    onTransitionEnd: (event: TransitionEvent) => {
      const dialog = options.dialog();
      if (!dialog || event.target !== dialog) return;
      if (event.propertyName !== 'transform') return;
      if (dialog.dataset.state === 'closing') finish(dialog);
    },
    onPointerDown: (event: PointerEvent) => {
      const dialog = options.dialog();
      pressedOutside = !!dialog && event.target === dialog;
      // con el teclado puesto, el primer toque afuera solo lo esconde
      if (!pressedOutside || !dialog || options.keyboard() === 0) return;
      const field = typingIn(dialog);
      if (!field) return;
      event.preventDefault();
      pressedOutside = false;
      field.blur();
    },
    // un clic sobre el velo (`::backdrop`) llega con el propio <dialog> como destino. También llega
    // así uno que empezó dentro, si la hoja se movió antes de soltar: ese no cierra
    onClick: (event: MouseEvent) => {
      const outside = pressedOutside;
      pressedOutside = false;
      if (!outside || event.target !== options.dialog()) return;
      if (options.modal()) options.onClose();
    },
    // sin modal no hay `cancel`: Esc se atiende acá
    onKeyDown: (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      if (options.modal()) return;
      event.preventDefault();
      options.onClose();
    },
    // Escape: no se cierra solo, sino por `open`, para que salga animado
    onCancel: (event: Event) => {
      event.preventDefault();
      options.onClose();
    },
    // el navegador lo cerró igual (p. ej. dos Escape seguidos en Chrome)
    onNativeClose: () => {
      const dialog = options.dialog();
      if (options.open() && dialog && !dialog.open) {
        leaveStack();
        options.onClose();
      }
    },
  };
}
