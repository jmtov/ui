export interface ColorOption {
  id: string;
  // el color de la muestra (cualquier valor CSS)
  color: string;
  // nombre accesible de la muestra
  name: string;
}

export interface ColorPickerProps {
  label: string;
  options: readonly ColorOption[];
  value: string;
  onChange: (id: string) => void;
  /** Qué está mal; la fila lo dice debajo. */
  error?: string;
  /** Nota debajo de la fila; el error la reemplaza. */
  hint?: string;
  class?: string;
}
