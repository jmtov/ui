// Hoja sobre `<dialog>`, abajo o a un costado (derecha o izquierda). Modal (por omisión): capa superior,
// foco atrapado, el resto inerte y velo en `::backdrop`, todo del navegador; se
// cierra con Esc, el velo o arrastrando la cabecera. Con `modal={false}` la
// página sigue usable y se cierra con Esc (con el foco dentro) o desde quien la usa.
import X from 'lucide-solid/icons/x';
import { children, createSignal, type JSX, Show } from 'solid-js';
import { retainWhileOpen } from '../../../hooks/retainWhileOpen/retainWhileOpen';
import { useSheetDrag } from '../../../hooks/useSheetDrag/useSheetDrag';
import { useSheetKeyboard } from '../../../hooks/useSheetKeyboard/useSheetKeyboard';
import IconButton from '../../actions/IconButton/IconButton';
import { useSheetDialog } from './Sheet.hooks';
import styles from './Sheet.module.css';
import type { SheetProps } from './Sheet.types';

export default function Sheet(props: SheetProps) {
  const [dialogRef, setDialogRef] = createSignal<HTMLDialogElement>();
  const [handleRef, setHandleRef] = createSignal<HTMLElement>();

  const isOpen = () => props.open;
  const title = retainWhileOpen(isOpen, () => props.title);
  const subtitle = retainWhileOpen(isOpen, () => props.subtitle);
  const titleHidden = retainWhileOpen(isOpen, () => props.titleHidden);
  const fullScreen = retainWhileOpen(isOpen, () => props.fullScreen);
  const edgeToEdge = retainWhileOpen(isOpen, () => props.edgeToEdge);
  const side = retainWhileOpen(isOpen, () => props.side ?? 'bottom');
  const aside = () => side() !== 'bottom';
  // sin velo o a un costado no se puede arrastrar ni tocar fuera: hace falta
  const closable = retainWhileOpen(
    isOpen,
    () => props.closeButton ?? (aside() || props.modal === false),
  );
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

  const drag = useSheetDrag({
    handle: () => (aside() ? undefined : handleRef()),
    height: () => dialogRef()?.offsetHeight ?? 0,
    onDismiss: () => props.onClose(),
    onStart: (event) =>
      !(event.target as HTMLElement).closest(`.${styles.sheet__aside}`),
  });
  const { keyboard, setBodyRef } = useSheetKeyboard({
    open: isOpen,
    root: dialogRef,
  });
  const dialog = useSheetDialog({
    dialog: dialogRef,
    open: isOpen,
    autofocus: () => props.autofocus ?? true,
    modal: () => props.modal ?? true,
    keyboard: () => keyboard(),
    onClose: () => props.onClose(),
  });

  const style = (): JSX.CSSProperties => {
    const transform = drag.dragging()
      ? `translateY(${drag.offset()}px)`
      : undefined;
    const kb = keyboard() > 0 ? `${keyboard()}px` : undefined;
    return { transform, '--kb': kb };
  };

  return (
    <dialog
      ref={setDialogRef}
      class={styles.sheet}
      classList={{
        [styles['sheet--dragging']]: drag.dragging(),
        [styles['sheet--fullscreen']]: fullScreen(),
        [styles['sheet--edge']]: edgeToEdge(),
        [styles['sheet--aside']]: aside(),
        [styles['sheet--right']]: side() === 'right',
        [styles['sheet--left']]: side() === 'left',
      }}
      style={style()}
      data-part="sheet"
      data-side={side()}
      data-keyboard={keyboard() > 0 ? '' : undefined}
      aria-label={title()}
      onPointerDown={dialog.onPointerDown}
      onClick={dialog.onClick}
      onKeyDown={dialog.onKeyDown}
      onTransitionEnd={dialog.onTransitionEnd}
      on:cancel={dialog.onCancel}
      on:close={dialog.onNativeClose}
    >
      {/* `showModal` enfoca esto y no el primer botón o campo: en el celular,
          un campo enfocado abre el teclado */}
      <div
        ref={setHandleRef}
        class={styles.sheet__handle}
        tabindex={-1}
        autofocus
      >
        <div class={styles.sheet__grabber} />
        <div class={styles.sheet__bar}>
          <Show when={icon()}>
            <span class={styles.sheet__icon}>{icon()}</span>
          </Show>
          <div class={styles.sheet__titles} data-part="sheet-titles">
            <Show when={title()}>
              <h2
                class={styles.sheet__title}
                classList={{ [styles['sheet__title--hidden']]: titleHidden() }}
                data-part="sheet-title"
              >
                {title()}
              </h2>
            </Show>
            <Show when={subtitle()}>
              <p class={styles.sheet__subtitle} data-part="sheet-subtitle">
                {subtitle()}
              </p>
            </Show>
          </div>
          <Show when={headerRight() || closable()}>
            {/* en fila invertida: el primero queda al extremo */}
            <span class={styles.sheet__aside}>
              <Show when={closable()}>
                <IconButton label="Cerrar" icon={X} onClick={props.onClose} />
              </Show>
              {headerRight()}
            </span>
          </Show>
        </div>
      </div>
      <div ref={setBodyRef} class={styles.sheet__body} data-part="sheet-body">
        {body()}
      </div>
    </dialog>
  );
}
