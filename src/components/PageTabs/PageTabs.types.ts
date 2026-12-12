import type { Component } from 'solid-js';

export interface PageTab<K extends string = string> {
  key: K;
  name: string;
  /** Un ícono antes del nombre. */
  icon?: Component;
  /** Un número junto al nombre; sin él, nada. */
  count?: number;
}

export interface PageTabsProps<K extends string = string> {
  tabs: readonly PageTab<K>[];
  /** Nombre accesible de la barra. */
  label: string;
  active: K;
  /** Qué hacer al elegir otra (cambiar de ruta, de estado…) es cosa de la app. */
  onSelect: (key: K) => void;
  /** Con un ancho mínimo por pestaña, para que las cortas no queden apretadas. */
  roomy?: boolean;
  class?: string;
}
