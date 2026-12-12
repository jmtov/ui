export interface FilePickerFile {
  name: string;
  size: number; // en bytes
}

export interface FilePickerProps {
  label: string;
  /** Lo que acepta el selector del sistema, por ejemplo ".docx,.md". */
  accept?: string;
  /** El archivo ya elegido: la zona se cambia por su nombre y tamaño. */
  file?: FilePickerFile | null;
  /** Recibe el archivo que se eligió o se soltó. */
  onFile: (file: File) => void;
  /** Texto corto junto al botón mientras no hay archivo. */
  zoneHint?: string;
  /** Lo que se lee al arrastrar un archivo encima; por omisión «Suéltalo aquí». */
  dropLabel?: string;
  /** Texto del botón; por omisión «Elegir archivo». */
  buttonLabel?: string;
  /** Qué está mal; la fila lo dice debajo. */
  error?: string;
  /** Nota debajo de la fila, como en los demás campos; el error la reemplaza. */
  hint?: string;
  class?: string;
}
