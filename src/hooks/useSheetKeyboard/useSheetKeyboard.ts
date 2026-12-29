import { type Accessor, createEffect, createSignal, onCleanup } from 'solid-js';
import { REDUCED_MOTION_QUERY } from '../useMediaQuery/useMediaQuery.constants';
import { readMedia } from '../useMediaQuery/useMediaQuery.utils';
import { keyboardHeight, scrollToReveal } from './useSheetKeyboard.utils';

/** Aire entre el campo enfocado y el borde del área que se ve. */
const REVEAL_GAP_PX = 12;

/** Desplaza solo el cuerpo del sheet: `scrollIntoView` también movería la página. */
function revealFocused(body: HTMLElement) {
  const focused = document.activeElement;
  if (!focused || !body.contains(focused) || !focused.matches(FIELDS)) return;
  // con su etiqueta, para que se vea qué se está llenando
  const target = focused.closest('label') ?? focused;
  const box = body.getBoundingClientRect();
  // el relleno de abajo es lo que tapa el teclado
  const covered = Number.parseFloat(getComputedStyle(body).paddingBottom) || 0;
  const still = readMedia(REDUCED_MOTION_QUERY);
  body.scrollBy({
    top: scrollToReveal(
      target.getBoundingClientRect(),
      { top: box.top, bottom: box.bottom - covered },
      REVEAL_GAP_PX,
    ),
    behavior: still ? 'auto' : 'smooth',
  });
}

export const FIELDS = 'input, select, textarea';
/** Los que abren teclado. */
const TYPED_FIELDS =
  'textarea, input:not([type]), input[type="text"], input[type="search"], input[type="email"], input[type="password"], input[type="number"], input[type="tel"], input[type="url"]';
/** Si el dedo se movió más que esto, estaba desplazando y no tocando. */
const TAP_SLOP_PX = 10;

/** El campo que enfocaría un toque ahí: él mismo, o el de su etiqueta. */
function tappedField(target: Element): HTMLElement | null {
  // un botón u otro control dentro de la etiqueta hace lo suyo
  const control = target.closest('button, a, input, select, textarea, label');
  const field = control instanceof HTMLLabelElement ? control.control : control;
  return field instanceof HTMLElement && field.matches(TYPED_FIELDS)
    ? field
    : null;
}

/**
 * Al tocar un campo, iOS desplaza toda la vista para sacarlo de detrás del
 * teclado y la hoja salta. Enfocarlo a mano con `preventScroll` lo evita; de
 * dejarlo a la vista se encarga `revealFocused`.
 */
function focusWithoutPanning(body: HTMLElement): () => void {
  let start: { x: number; y: number } | undefined;
  const onStart = (event: TouchEvent) => {
    const touch = event.changedTouches[0];
    start = touch && { x: touch.clientX, y: touch.clientY };
  };
  const onEnd = (event: TouchEvent) => {
    const touch = event.changedTouches[0];
    const field = tappedField(event.target as Element);
    if (!start || !touch || !field || field.matches(':disabled')) return;
    // ya enfocado: el toque es para mover el cursor
    if (field === document.activeElement) return;
    const moved = Math.hypot(touch.clientX - start.x, touch.clientY - start.y);
    if (moved > TAP_SLOP_PX || !event.cancelable) return;
    event.preventDefault();
    field.focus({ preventScroll: true });
  };
  body.addEventListener('touchstart', onStart, { passive: true });
  body.addEventListener('touchend', onEnd);
  return () => {
    body.removeEventListener('touchstart', onStart);
    body.removeEventListener('touchend', onEnd);
  };
}

/**
 * Tocar «Guardar» no le quita el foco al campo: si se lo quita, la hoja baja
 * antes del clic, el botón se va de debajo del dedo y no se envía nada.
 */
function keepFocusOnSubmit(body: HTMLElement): () => void {
  const onDown = (event: MouseEvent) => {
    const focused = document.activeElement;
    if (!focused?.matches(FIELDS) || !body.contains(focused)) return;
    if ((event.target as Element).closest('button[type="submit"]'))
      event.preventDefault();
  };
  body.addEventListener('mousedown', onDown);
  return () => body.removeEventListener('mousedown', onDown);
}

/**
 * El teclado en pantalla dentro de una hoja: cuánto tapa, y que el campo
 * enfocado quede a la vista. `setBodyRef` va en el cuerpo que se desplaza.
 */
export function useSheetKeyboard(options: {
  open: Accessor<boolean>;
  root: Accessor<HTMLElement | undefined>;
}) {
  // El teclado en pantalla: iOS no achica el viewport de layout al abrirlo,
  // pero sí el visual. Solo se mide con el sheet abierto y un campo enfocado:
  // al salir del campo Safari avisa del cambio de alto con retraso, y mientras
  // tanto el relleno taparía el contenido.
  const [keyboard, setKeyboard] = createSignal(0);
  createEffect(() => {
    const vv = window.visualViewport;
    const root = options.root();
    if (!options.open() || !vv || !root) return;
    const update = () => {
      const focused = document.activeElement;
      const typing = !!focused?.matches(FIELDS) && root.contains(focused);
      setKeyboard(typing ? keyboardHeight(window.innerHeight, vv) : 0);
    };
    // En la tarea siguiente: así llega el clic del botón que se esté tocando
    // antes de que la hoja se mueva, y pasar a otro campo no quita el relleno.
    let leaving: ReturnType<typeof setTimeout> | undefined;
    const onFocusOut = () => {
      clearTimeout(leaving);
      leaving = setTimeout(update);
    };
    update();
    vv.addEventListener('resize', update);
    root.addEventListener('focusin', update);
    root.addEventListener('focusout', onFocusOut);
    onCleanup(() => {
      clearTimeout(leaving);
      vv.removeEventListener('resize', update);
      root.removeEventListener('focusin', update);
      root.removeEventListener('focusout', onFocusOut);
      setKeyboard(0);
    });
  });

  const [bodyRef, setBodyRef] = createSignal<HTMLElement>();
  createEffect(() => {
    const el = bodyRef();
    if (!el) return;
    onCleanup(focusWithoutPanning(el));
    onCleanup(keepFocusOnSubmit(el));
  });

  // Con teclado, el campo enfocado queda a la vista: al aparecer o cambiar de
  // alto el teclado, y al pasar a otro campo. En el frame siguiente, con el
  // panel ya acomodado.
  createEffect(() => {
    const el = bodyRef();
    if (!el || keyboard() === 0) return;
    let pending = 0;
    const reveal = () => {
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(() => revealFocused(el));
    };
    reveal();
    el.addEventListener('focusin', reveal);
    onCleanup(() => {
      cancelAnimationFrame(pending);
      el.removeEventListener('focusin', reveal);
    });
  });

  return { keyboard, setBodyRef };
}
