import { createSignal, onCleanup, onMount } from 'solid-js';
import { SCAN_INTERVAL_MS } from './QrScanner.constants';

/** Abre la cámara trasera y lee el primer QR que vea. */
export function useQrScanner(
  video: () => HTMLVideoElement,
  preview: () => HTMLCanvasElement,
  onRead: (text: string) => void,
) {
  const [blocked, setBlocked] = createSignal(false);
  let stream: MediaStream | undefined;
  let frame = 0;
  let lookedAt = 0;
  let closed = false;

  function stop() {
    // sin cámara (o en el servidor) no hay cuadro que cancelar
    if (frame) cancelAnimationFrame(frame);
    for (const track of stream?.getTracks() ?? []) track.stop();
  }
  onCleanup(() => {
    closed = true;
    stop();
  });

  /** El lector pesa: se carga solo al escanear (el service worker ya lo tiene guardado). */
  let read: typeof import('jsqr').default | undefined;

  /** Pinta cada cuadro en el canvas y, cada tanto, busca un QR en él. */
  function paint(now: number) {
    frame = requestAnimationFrame(paint);
    const { videoWidth: width, videoHeight: height } = video();
    const context = preview().getContext('2d', { willReadFrequently: true });
    if (!width || !context) return;
    if (preview().width !== width) preview().width = width;
    if (preview().height !== height) preview().height = height;
    context.drawImage(video(), 0, 0);
    if (!read || now - lookedAt < SCAN_INTERVAL_MS) return;
    lookedAt = now;
    const image = context.getImageData(0, 0, width, height);
    const found = read(image.data, width, height);
    if (!found) return;
    stop();
    onRead(found.data);
  }

  onMount(async () => {
    try {
      read = (await import('jsqr')).default;
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      // se cerró mientras pedía permiso
      if (closed) return stop();
      video().muted = true;
      video().srcObject = stream;
      await video().play();
      frame = requestAnimationFrame(paint);
    } catch {
      setBlocked(true);
    }
  });

  return { blocked };
}
