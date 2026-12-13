import type { Component } from 'solid-js';

export interface PageTab<K extends string = string> {
  key: K;
  name: string;
  /** Un ícono antes del nombre. */
  icon?: Component;
  /** Un número junto al nombre; sin él, nada. */
  count?: number;
  /** Con dirección, la pestaña es un enlace (abrir en otra, mantener pulsado). */
  href?: string;
}

export interface PageTabsProps<K extends string = string> {
  tabs: readonly PageTab<K>[];
  /** Nombre accesible de la barra. */
  label: string;
  active: K;
  /**
   * Qué hacer al elegir otra (cambiar de ruta, de estado…) es cosa de la app.
   * En un enlace reemplaza a la navegación del navegador en el clic simple; sin
   * él, navega el navegador.
   */
  onSelect?: (key: K) => void;
  /** Con un ancho mínimo por pestaña, para que las cortas no queden apretadas. */
  roomy?: boolean;
  class?: string;
}
