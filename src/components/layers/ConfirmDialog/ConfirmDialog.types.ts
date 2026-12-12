export interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message?: string;
  // rojo (default) para lo que elimina o descarta; 'default' es un botón normal
  tone?: 'default' | 'danger';
  // default "Eliminar" con danger y "Confirmar" con default
  confirmLabel?: string;
  pending?: boolean;
  // default "Eliminando…" con danger y "Confirmando…" con default
  pendingLabel?: string;
  onConfirm: () => void;
  onClose: () => void;
}
