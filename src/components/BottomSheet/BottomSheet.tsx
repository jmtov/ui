import {
  children,
  createComputed,
  createEffect,
  createSignal,
  type JSX,
  onCleanup,
  Show,
  untrack,
} from 'solid-js';
import { isServer } from 'solid-js/web';
import { useBottomSheet } from '../../hooks/useBottomSheet/useBottomSheet';
import { inertOutside } from '../../inert/inertOutside';
import styles from './BottomSheet.module.css';
import { keyboardHeight, scrollToReveal } from './BottomSheet.utils';

// Bottom sheet parcial sobre native popover ("manual": top layer, pero el
// navegador no lo cierra solo ni cierra otros al abrirse — varias capas
// conviven apiladas y las cierra el OverlayHost: Esc, scrim y arrastre).
// Siempre se monta dentro del OverlayHost (ver `overlay.sheet`). Dentro del
// popover van scrim + panel propios: el ::backdrop del popover no captura
// clics fiable en WebKit.
// Copiado de ha-pwa (components/BottomSheet), mismo patrón base.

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
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  body.scrollBy({
    top: scrollToReveal(
      target.getBoundingClientRect(),
      { top: box.top, bottom: box.bottom - covered },
      REVEAL_GAP_PX,
    ),
    behavior: still ? 'auto' : 'smooth',
  });
}

const FIELDS = 'input, select, textarea';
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

/** Duración de la transición del elemento según el CSS (0 si no hay o se pidió menos movimiento). */
function transitionMs(element: HTMLElement): number {
  const first =
    getComputedStyle(element).transitionDuration.split(',')[0]?.trim() ?? '';
  const value = Number.parseFloat(first);
  if (!Number.isFinite(value)) return 0;
  return first.endsWith('ms') ? value : value * 1000;
}

// Lo último que la hoja mostró estando abierta. Al cerrarse, quien la usa suele
// vaciar de golpe título, íconos y contenido (porque ya no hay nada
// seleccionado); sin esto la hoja saldría vacía y encogida. Con esto sale tal
// como estaba. Se actualiza solo mientras `open` es true.
function retainWhileOpen<T>(open: () => boolean, value: () => T): () => T {
  const [kept, setKept] = createSignal<T>(untrack(value));
  createComputed(() => {
    if (open()) {
      const next = value();
      setKept(() => next);
    }
  });
  return kept;
}

export default function BottomSheet(props: {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  icon?: JSX.Element;
  headerRight?: JSX.Element;
  fullScreen?: boolean;
  // con `fullScreen`: llega hasta el borde de arriba de la pantalla (sin el
  // margen que deja ver lo de atrás) y el handle baja del área segura, como el
  // reproductor de Apple Music. Sin `fullScreen` no hace nada.
  edgeToEdge?: boolean;
  // el cuerpo sin margen lateral: cada sección del contenido pone el suyo, así
  // lo que va de orilla a orilla (una fila que se desliza) no se ve cortado
  bleed?: boolean;
  // foca el primer input/select/textarea del contenido al abrir — default
  // true. Apagar en sheets donde no es el foco natural (ej. editar algo
  // donde el primer campo ya viene precargado, molesta abrir teclado).
  autofocus?: boolean;
  children: JSX.Element;
}) {
  const [rootRef, setRootRef] = createSignal<HTMLElement>();
  const [panelRef, setPanelRef] = createSignal<HTMLElement>();
  const [handleRef, setHandleRef] = createSignal<HTMLElement>();

  const isOpen = () => props.open;
  const title = retainWhileOpen(isOpen, () => props.title);
  const subtitle = retainWhileOpen(isOpen, () => props.subtitle);
  const fullScreen = retainWhileOpen(isOpen, () => props.fullScreen);
  const bleed = retainWhileOpen(isOpen, () => props.bleed);
  const edgeToEdge = retainWhileOpen(isOpen, () => props.edgeToEdge);
  const icon = retainWhileOpen(
    isOpen,
    children(() => props.icon),
  );
  const headerRight = retainWhileOpen(
    isOpen,
    children(() => props.headerRight),
  );
  const body = retainWhileOpen(
    isOpen,
    children(() => props.children),
  );

  const drag = useBottomSheet({
    handle: handleRef,
    height: () => panelRef()?.offsetHeight ?? 0,
    onDismiss: () => props.onClose(),
    onStart: (e) =>
      !(e.target as HTMLElement).closest(`.${styles.bsheet__aside}`),
  });

  // El teclado en pantalla: iOS no achica el viewport de layout al abrirlo,
  // pero sí el visual. Solo se mide con el sheet abierto y un campo enfocado:
  // al salir del campo Safari avisa del cambio de alto con retraso, y mientras
  // tanto el relleno taparía el contenido.
  const [keyboard, setKeyboard] = createSignal(0);
  createEffect(() => {
    const vv = window.visualViewport;
    const root = rootRef();
    if (!props.open || !vv || !root) return;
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
    if (el) onCleanup(focusWithoutPanning(el));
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

  // Con el sheet abierto, Tab no puede salir hacia lo que hay detrás.
  createEffect(() => {
    const el = rootRef();
    if (!el || !props.open) return;
    onCleanup(inertOutside(el));
  });

  // La entrada y la salida las lleva `data-state` (open | closing), no
  // `:popover-open`: el popover se queda abierto (en la capa superior) mientras
  // dura la salida y recién después (al terminar su `transitionend`) se oculta. Así no depende de animar
  // `display`/`overlay` con `allow-discrete`, que Safari/WebKit no soporta
  // igual y el sheet desaparecía de golpe al cerrar.
  let frame = 0;
  createEffect(() => {
    const el = rootRef();
    if (!el) return;
    cancelAnimationFrame(frame);
    try {
      const isOpen = el.matches(':popover-open');
      if (props.open) {
        if (!isOpen) {
          el.showPopover();
          if (props.autofocus ?? true) {
            // recién visible ahora (display:none hasta showPopover) — el
            // focus antes de esto no agarra. Primer campo enfocable del
            // contenido, sea lo que sea: no hace falta pasar un ref.
            // `preventScroll`: el sheet recién abre con scrollTop 0, así que
            // el primer campo ya es visible sin scrollear — el
            // scroll-into-view automático de iOS no sabe cuánto tapa el
            // teclado (el panel no se achica al abrirse, mismo motivo que el
            // comentario sobre vh/dvh más abajo) y sobrestima cuánto
            // scrollear, terminando por esconder el campo en vez de
            // mostrarlo.
            panelRef()
              ?.querySelector<HTMLElement>(FIELDS)
              ?.focus({ preventScroll: true });
          }
        }
        // Se fuerza el cálculo de estilo con el panel fuera de pantalla y recién
        // después se pide el estado final, para que haya transición.
        el.getBoundingClientRect();
        frame = requestAnimationFrame(() => {
          if (props.open) el.dataset.state = 'open';
        });
      } else if (isOpen && el.dataset.state !== 'closing') {
        const panel = untrack(panelRef);
        // Sin movimiento que esperar (nunca llegó a entrar, o «reducir
        // movimiento» deja la duración en 0): no habría `transitionend`.
        const animated =
          el.dataset.state === 'open' && !!panel && transitionMs(panel) > 0;
        el.dataset.state = 'closing';
        const finish = () => {
          if (props.open) return; // se volvió a abrir mientras salía
          if (el.matches(':popover-open')) el.hidePopover();
          delete el.dataset.state;
        };
        if (!animated || !panel) {
          finish();
        } else {
          const onEnd = (event: TransitionEvent) => {
            if (event.target !== panel || event.propertyName !== 'transform')
              return;
            finish();
          };
          panel.addEventListener('transitionend', onEnd);
          // Si se vuelve a abrir (o se desmonta) antes de terminar, deja de escuchar.
          onCleanup(() => panel.removeEventListener('transitionend', onEnd));
        }
      }
    } catch {
      /* popover no soportado (Safari viejo) */
    }
  });
  // En el pre-render no hay `cancelAnimationFrame` y los `onCleanup` sí corren.
  if (!isServer) onCleanup(() => cancelAnimationFrame(frame));

  // el navegador lo cierra solo (Esc / light-dismiss) -> sincronizar estado
  createEffect(() => {
    const el = rootRef();
    if (!el) return;
    const onToggle = (e: Event) => {
      if ((e as ToggleEvent).newState === 'closed' && props.open)
        props.onClose();
    };
    el.addEventListener('toggle', onToggle);
    onCleanup(() => el.removeEventListener('toggle', onToggle));
  });

  return (
    <section
      ref={setRootRef}
      popover="manual"
      class={styles['bsheet-root']}
      aria-label={title()}
      data-keyboard={keyboard() > 0 ? '' : undefined}
      style={keyboard() > 0 ? { '--kb': `${keyboard()}px` } : undefined}
    >
      <button
        type="button"
        class={styles.bsheet__scrim}
        aria-label="Cerrar"
        onClick={() => props.onClose()}
      />
      <div
        ref={setPanelRef}
        class={styles.bsheet}
        classList={{
          [styles['bsheet--dragging']]: drag.dragging(),
          [styles['bsheet--fullscreen']]: fullScreen(),
          [styles['bsheet--bleed']]: bleed(),
          [styles['bsheet--edge']]: edgeToEdge(),
        }}
        style={
          drag.dragging()
            ? { transform: `translateY(${drag.offset()}px)` }
            : undefined
        }
      >
        <div ref={setHandleRef} class={styles.bsheet__handle}>
          <div class={styles.bsheet__grabber} />
          <div class={styles.bsheet__bar}>
            <Show when={icon()}>
              <span class={styles.bsheet__icon}>{icon()}</span>
            </Show>
            <div class={styles.bsheet__titles}>
              <Show when={title()}>
                <h3 class={styles.bsheet__title}>{title()}</h3>
              </Show>
              <Show when={subtitle()}>
                <p class={styles.bsheet__subtitle}>{subtitle()}</p>
              </Show>
            </div>
            <Show when={headerRight()}>
              <span class={styles.bsheet__aside}>{headerRight()}</span>
            </Show>
          </div>
        </div>
        <div ref={setBodyRef} class={styles.bsheet__body}>
          {body()}
        </div>
      </div>
    </section>
  );
}
