import type { Component, JSX } from 'solid-js';

export interface TabItem<K extends string = string> {
  key: K;
  name: string;
  // con ícono, solo se ve el ícono y `name` queda como nombre accesible y tooltip
  icon?: Component;
}

export interface TabsProps<K extends string = string> {
  tabs: readonly TabItem<K>[];
  // nombre accesible del grupo de tabs
  label: string;
  // Controlado: con `onSelect`, la app dice cuál está activa (`active`) y qué
  // pasa al elegir otra. `undefined` = ninguna.
  active?: K;
  onSelect?: (key: K) => void;
  // Sin `onSelect` las tabs llevan su propio estado, que arranca en
  // `defaultActive` (o la primera, salvo con `allowDeselect`).
  defaultActive?: K;
  // Tocar la activa la cierra (nada seleccionado): para secciones opcionales.
  // En modo controlado avisa con `onDeselect`.
  allowDeselect?: boolean;
  onDeselect?: () => void;
  // del ancho de su contenido, no de todo el espacio disponible
  compact?: boolean;
  className?: string; // la barra de tabs
  // El contenido bajo la barra, según la activa. Anima el alto al cambiar de
  // tab (vistas de distinto tamaño). Sin esto, solo hay barra.
  children?: (active: () => K | undefined) => JSX.Element;
}
