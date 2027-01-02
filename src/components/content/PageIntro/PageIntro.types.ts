import type { Component } from 'solid-js';

export interface PageIntroProps {
  icon: Component;
  // sin título cuando el encabezado de la pantalla ya lo dice
  title?: string;
  text: string;
  class?: string;
}
