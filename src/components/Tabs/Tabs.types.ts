import type { Component } from 'solid-js';

export interface TabItem<K extends string = string> {
  key: K;
  name: string;
  // con ícono, solo se ve el ícono y `name` queda como nombre accesible y tooltip
  icon?: Component;
}

export interface TabsProps<K extends string = string> {
  tabs: readonly TabItem<K>[];
  active: K;
  onSelect: (key: K) => void;
  // nombre accesible del grupo de tabs
  label: string;
  // del ancho de su contenido, no de todo el espacio disponible
  compact?: boolean;
  className?: string;
}
