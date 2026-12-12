import type { Component, JSX } from 'solid-js';

export interface CollapsibleProps {
  title: string;
  /** Un ícono antes del título. */
  icon?: Component;
  /** Junto al título mientras está plegada: «(3)», «(7 secciones)». */
  note?: string;
  /** La nota se ve también abierta. */
  noteAlways?: boolean;
  /** Sin `open`, arranca así (por omisión, abierta). */
  defaultOpen?: boolean;
  /** Controlada: la app dice si está abierta. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Lo que va a la derecha del título (un botón, unas pestañas). */
  aside?: JSX.Element;
  /** Entra el título lo que el relleno de una pestaña, para alinearlo con PageTabs. */
  inset?: boolean;
  /** El nivel del título en la página (por omisión, h2). */
  as?: 'h2' | 'h3' | 'h4';
  class?: string;
  children: JSX.Element;
}
