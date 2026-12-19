// Un aviso del store: lo dibuja con su estado de salida. No es popover ni
// modal: vive donde esté el SnackbarOutlet.

import type { SnackbarLayer } from '../../../overlay/overlay.types';
import Snackbar from './Snackbar';

export default function SnackbarLayerView(props: { layer: SnackbarLayer }) {
  const options = () => props.layer.options();
  return (
    <Snackbar
      message={options().message}
      detail={options().detail}
      icon={options().icon}
      tone={options().tone}
      action={options().action}
      onClick={
        options().onClick
          ? () => {
              options().onClick?.();
              props.layer.cancel();
            }
          : undefined
      }
      closeLabel={options().closeLabel}
      closing={!props.layer.open()}
      onClose={
        options().persistent
          ? undefined
          : () => {
              // `onClose` (al cancelar) va después de `onDismiss`
              options().onDismiss?.();
              props.layer.cancel();
            }
      }
    />
  );
}
