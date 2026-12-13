import type { Component, JSX } from 'solid-js';
import type { SheetLayerProps } from '../../../overlay/overlay.types';

/** Color del ícono o de la marca de un elemento. */
export type SelectItemTone =
  | 'muted'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger';

/** Un elemento de la lista. Cada caso adapta sus datos a esta forma. */
export interface SelectItem {
  id: string;
  title: string;
  /** Una línea chica bajo el título. */
  description?: string;
  /** Una etiqueta a la derecha. */
  tag?: string;
  /** Un ícono antes del título. */
  icon?: Component<{ class?: string }>;
  /** El color del ícono; sin él, el del texto. */
  tone?: SelectItemTone;
  /** Lo que va al inicio de la fila, antes del título. Se llama al pintar la fila. */
  leading?: () => JSX.Element;
  /** El grupo al que pertenece; sin él, va al final, sin título de grupo. */
  groupId?: string;
}

export interface SelectGroup {
  id: string;
  title: string;
}

/** Cuántos se pueden elegir: uno o varios. */
export type SelectSelection = 'single' | 'multiple';

/**
 * Cuándo vale la elección: `tap` al tocar (única: elige y cierra; múltiple: cada
 * toque avisa por `onChange`, sin pie) o `confirm` con un botón.
 */
export type SelectMode = 'tap' | 'confirm';

/** «Agregar uno más»: abre la hoja de esa entidad y devuelve el elemento creado. */
export interface SelectCreate {
  label: string;
  run: () => Promise<SelectItem | undefined>;
}

/** Editar o borrar desde la fila. Quien lo usa cambia sus `items` según lo que devuelva. */
export interface SelectManage {
  edit?: (id: string) => Promise<SelectItem | undefined>;
  /** Pide confirmación y dice si se borró. */
  remove?: (id: string) => Promise<boolean>;
  /** El ícono del botón de opciones de cada fila (por omisión, «…»). */
  menuIcon?: Component;
}

/** Opciones de la hoja, sin los datos de la elección. */
export interface SelectSheetOptions {
  /** Línea chica sobre el título. */
  subtitle?: string;
  /** Párrafo debajo del título. */
  description?: string;
  mode?: SelectMode;
  /** Solo en única: una primera opción («Nadie») que deja la elección vacía. */
  noneLabel?: string;
  /** Solo en múltiple: máximo de elegidas; al llegar, las demás se deshabilitan. */
  max?: number;
  /** El buscador aparece con más elementos que esto (por omisión 5). */
  searchAbove?: number;
  searchLabel?: string;
  /** Lo que se lee si no hay ningún elemento. */
  emptyLabel?: string;
  /** Título de la sección de los elementos sin grupo (por omisión «Otros»). */
  ungroupedTitle?: string;
  /** Texto del botón de aplicar (por omisión «Aplicar»). */
  confirmLabel?: string;
  create?: SelectCreate;
  manage?: SelectManage;
  /** Con una «X» para cerrar, además de Esc, tocar afuera y arrastrar. */
  closeButton?: boolean;
  /** Foca el primer campo al abrir (por omisión); en el celular abre el teclado. */
  autofocus?: boolean;
}

/** Resuelve con los ids elegidos, o sin resultado si se cierra sin elegir. */
export type SelectSheetProps = SheetLayerProps<string[]> &
  SelectSheetOptions & {
    title: string;
    items: SelectItem[];
    groups?: SelectGroup[];
    selection: SelectSelection;
    /** Los ids elegidos ahora. */
    selected: string[];
    /** Solo en múltiple con `tap`: se llama con la lista completa en cada toque. */
    onChange?: (ids: string[]) => void;
  };
