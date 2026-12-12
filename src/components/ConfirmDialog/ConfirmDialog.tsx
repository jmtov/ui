// Confirmación genérica para una acción destructiva — envuelve Sheet (reusa su
// mecánica de `<dialog>` y arrastre) en vez de armar un modal propio. No se
// monta a mano: se pide con `useOverlay().confirm(...)` y lo dibuja el
// OverlayHost (que maneja Esc).
import { Show } from 'solid-js';
import Button from '../Button/Button';
import Sheet from '../Sheet/Sheet';
import styles from './ConfirmDialog.module.css';
import type { ConfirmDialogProps } from './ConfirmDialog.types';

export default function ConfirmDialog(props: ConfirmDialogProps) {
  return (
    <Sheet open={props.open} onClose={props.onClose} title={props.title}>
      <div class={styles.dialog}>
        <Show when={props.message}>
          <p class={styles.message}>{props.message}</p>
        </Show>
        <div class={styles.actions}>
          <Button
            variant="outline"
            className={styles.actionButton}
            disabled={props.pending}
            onClick={props.onClose}
          >
            Cancelar
          </Button>
          <Button
            variant="solid"
            tone="danger"
            className={styles.actionButton}
            disabled={props.pending}
            onClick={props.onConfirm}
          >
            {props.pending
              ? (props.pendingLabel ?? 'Eliminando…')
              : (props.confirmLabel ?? 'Eliminar')}
          </Button>
        </div>
      </div>
    </Sheet>
  );
}
