import type { JSX } from 'solid-js';

export interface FileInputFile {
  name: string;
  size: number; // en bytes
}

export interface FileInputProps
  extends Pick<
    JSX.ButtonHTMLAttributes<HTMLButtonElement>,
    | 'id'
    | 'aria-label'
    | 'aria-labelledby'
    | 'aria-describedby'
    | 'aria-invalid'
  > {
  /** Lo que acepta el selector del sistema, por ejemplo ".docx,.md". */
  accept?: string;
  /** El archivo ya elegido: la zona se cambia por su nombre y tamaño. */
  file?: FileInputFile | null;
  /** Recibe el archivo que se eligió o se soltó. */
  onFile: (file: File) => void;
  /** false cuando el nombre del archivo ya se muestra fuera (FileRow). */
  showFile?: boolean;
  /** Texto corto junto al botón mientras no hay archivo. */
  zoneHint?: string;
  /** Lo que se lee al arrastrar un archivo encima; por omisión «Suéltalo aquí». */
  dropLabel?: string;
  /** Texto del botón; por omisión «Elegir archivo». */
  buttonLabel?: string;
  /** `inline` (por omisión): un botón con la zona alrededor. `dropzone`: zona grande para arrastrar o tocar. */
  variant?: 'inline' | 'dropzone';
  /** Solo `dropzone`: se está leyendo el archivo; en lugar del tamaño dice «Leyendo…» y no deja cambiarlo. */
  reading?: boolean;
  /** Solo `dropzone`: qué se puede subir, bajo «o haz clic para elegirlo». */
  hint?: string;
  /** Solo `dropzone`: título de la zona; por omisión «Arrastra tu archivo aquí». */
  zoneTitle?: string;
  /** Solo `dropzone`: texto del cambio con archivo elegido; por omisión «Cambiar archivo». */
  changeLabel?: string;
  class?: string; // al envoltorio
}
