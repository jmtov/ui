import type { Component } from 'solid-js';

export interface NavBarTab {
  label: string; // se ve debajo del ícono (o es el nombre accesible sin labels)
  icon: Component;
  active: boolean;
  onSelect: () => void;
}

export interface NavBarProps {
  tabs: readonly NavBarTab[];
  // nombre accesible de la barra
  label?: string;
  // el nombre de cada tab bajo su ícono; default true
  showLabels?: boolean;
  // para que la app ubique la barra (margen, alineación) sin tocar su CSS
  className?: string;
}
