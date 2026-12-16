// Confirmación genérica para una acción destructiva — envuelve Sheet (reusa su
// mecánica de `<dialog>` y arrastre) en vez de armar un modal propio. No se
// monta a mano: se pide con `useOverlay().confirm(...)` y lo dibuja el
// OverlayHost (que maneja Esc).
import { Show } from 'solid-js';
import Button from '../../actions/Button/Button';
import Sheet from '../Sheet/Sheet';
import styles from './ConfirmDialog.module.css';
import type { ConfirmDialogProps } from './ConfirmDialog.types';

export default function ConfirmDialog(props: ConfirmDialogProps) {
  const tone = () => props.tone ?? 'danger';
  const confirmLabel = () =>
    props.confirmLabel ?? (tone() === 'danger' ? 'Eliminar' : 'Confirmar');
  const pendingLabel = () =>
    props.pendingLabel ??
    (tone() === 'danger' ? 'Eliminando…' : 'Confirmando…');
  return (
    <Sheet open={props.open} onClose={props.onClose} title={props.title}>
      <div class={styles.dialog} data-part="confirm-dialog">
        <Show when={props.message}>
          <p class={styles.message}>{props.message}</p>
        </Show>
        <div class={styles.actions}>
          <Button
            variant="outline"
            class={styles.actionButton}
            disabled={props.pending}
            onClick={props.onClose}
          >
            Cancelar
          </Button>
          <Button
            variant="solid"
            tone={tone()}
            class={styles.actionButton}
            disabled={props.pending}
            onClick={props.onConfirm}
          >
            {props.pending ? pendingLabel() : confirmLabel()}
          </Button>
        </div>
      </div>
    </Sheet>
  );
}
