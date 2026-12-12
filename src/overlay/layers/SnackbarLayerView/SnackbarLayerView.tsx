// Un aviso del store: lo dibuja con su estado de salida. No es popover ni
// modal: vive donde esté el SnackbarOutlet.
import Snackbar from '../../../components/layers/Snackbar/Snackbar';
import type { SnackbarLayer } from '../../overlay.types';

export default function SnackbarLayerView(props: { layer: SnackbarLayer }) {
  const options = () => props.layer.options();
  return (
    <Snackbar
      message={options().message}
      detail={options().detail}
      icon={options().icon}
      tone={options().tone}
      action={options().action}
      closeLabel={options().closeLabel}
      closing={!props.layer.open()}
      onClose={
        options().persistent
          ? undefined
          : () => {
              props.layer.cancel();
              options().onDismiss?.();
            }
      }
    />
  );
}
