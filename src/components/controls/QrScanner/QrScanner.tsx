// La cámara trasera leyendo un QR. La librería que lo lee se carga solo al montarlo.
import { Show } from 'solid-js';
import { useQrScanner } from './QrScanner.hooks';
import styles from './QrScanner.module.css';
import type { QrScannerProps } from './QrScanner.types';

export default function QrScanner(props: QrScannerProps) {
  let video!: HTMLVideoElement;
  let preview!: HTMLCanvasElement;
  const scanner = useQrScanner(
    () => video,
    () => preview,
    (text) => props.onRead(text),
  );
  return (
    <Show
      when={!scanner.blocked()}
      fallback={
        <p class={styles.blocked}>
          {props.blockedText ?? 'No se pudo abrir la cámara.'}
        </p>
      }
    >
      {/* Safari lee la cámara dentro de una hoja pero no pinta el video: se ve el canvas */}
      <div class={styles.frame} data-part="qr-scanner">
        <video ref={video} class={styles.video} autoplay muted playsinline />
        <canvas ref={preview} class={styles.preview} />
      </div>
    </Show>
  );
}
