// Hoja inferior sobre `<dialog>` modal: capa superior, foco atrapado, el resto
// inerte y velo en `::backdrop`, todo del navegador. Prototipo que reemplazará a
// BottomSheet (mismas props); por ahora no se exporta desde el índice.
import { children, createSignal, type JSX, Show } from 'solid-js';
import { retainWhileOpen } from '../../hooks/retainWhileOpen/retainWhileOpen';
import { useBottomSheet } from '../../hooks/useBottomSheet/useBottomSheet';
import { useSheetKeyboard } from '../../hooks/useSheetKeyboard/useSheetKeyboard';
import { useSheetDialog } from './Sheet.hooks';
import styles from './Sheet.module.css';
import type { SheetProps } from './Sheet.types';

export default function Sheet(props: SheetProps) {
  const [dialogRef, setDialogRef] = createSignal<HTMLDialogElement>();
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
    // biome-ignore lint/a11y/useKeyWithClickEvents: Escape ya cierra el <dialog>
    <dialog
      ref={setDialogRef}
      class={styles.sheet}
      classList={{
        [styles['sheet--dragging']]: drag.dragging(),
        [styles['sheet--fullscreen']]: fullScreen(),
        [styles['sheet--bleed']]: bleed(),
        [styles['sheet--edge']]: edgeToEdge(),
      }}
      style={style()}
      data-keyboard={keyboard() > 0 ? '' : undefined}
      aria-label={title()}
      onClick={dialog.onClick}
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
          <div class={styles.sheet__titles}>
            <Show when={title()}>
              <h2 class={styles.sheet__title}>{title()}</h2>
            </Show>
            <Show when={subtitle()}>
              <p class={styles.sheet__subtitle}>{subtitle()}</p>
            </Show>
          </div>
          <Show when={headerRight()}>
            <span class={styles.sheet__aside}>{headerRight()}</span>
          </Show>
        </div>
      </div>
      <div ref={setBodyRef} class={styles.sheet__body}>
        {body()}
      </div>
    </dialog>
  );
}
