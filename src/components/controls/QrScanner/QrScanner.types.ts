export interface QrScannerProps {
  // El primer QR que vea; después se apaga la cámara.
  onRead: (text: string) => void;
  // Qué decir si no se pudo abrir la cámara.
  blockedText?: string;
}
