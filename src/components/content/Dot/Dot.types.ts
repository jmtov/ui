export type DotTone = 'default' | 'muted' | 'danger' | 'success' | 'warning';
export type DotSize = 'sm' | 'md' | 'lg';

export interface DotProps {
  tone?: DotTone; // default "default" (el color del texto)
  size?: DotSize; // default "md"; el lado es un token de espacio
  // De vez en cuando sale una silueta del punto y se desvanece (sin movimiento reducido).
  ping?: boolean;
  // Aro fijo y tenue alrededor, para que el punto no se pierda sobre otro fondo.
  ring?: boolean;
  // Parpadea: algo está en curso (sin movimiento reducido es un aro hueco).
  blink?: boolean;
  // Con etiqueta el punto es una imagen para lectores de pantalla; sin ella, decorativo.
  label?: string;
  // Texto del tooltip de la lib (mouse encima, o long-press en el celular). Sin `label`, también es el nombre accesible.
  tooltip?: string;
  class?: string;
}
