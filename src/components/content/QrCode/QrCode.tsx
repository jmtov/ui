// Un texto como código QR. Siempre negro sobre blanco: las cámaras lo leen mejor.
import { renderSVG } from 'uqr';
import styles from './QrCode.module.css';
import type { QrCodeProps } from './QrCode.types';

export default function QrCode(props: QrCodeProps) {
  const source = () =>
    `data:image/svg+xml,${encodeURIComponent(renderSVG(props.text, { border: 2 }))}`;
  return (
    <img
      class={styles.qr}
      data-part="qr-code"
      src={source()}
      alt={props.label ?? 'Código QR'}
    />
  );
}
