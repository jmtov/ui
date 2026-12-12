import type { Component } from 'solid-js';

export interface EmptyStateAction {
  label: string;
  icon?: Component;
  // sin href, la acción es un botón: onClick es lo que hace. Con href es un
  // enlace (onClick, si está, corre antes de navegar sin recargar).
  href?: string;
  onClick?: () => void;
}

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: Component;
  action?: EmptyStateAction;
  compact?: boolean;
  class?: string;
}
