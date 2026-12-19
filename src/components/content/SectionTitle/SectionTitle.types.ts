import type { Component, JSX } from 'solid-js';

export interface SectionTitleProps {
  // nivel del encabezado; default h2
  as?: 'h2' | 'h3';
  // ícono antes del texto (decorativo)
  icon?: Component;
  // contador después del texto, en `· n`; se muestra también si es 0
  count?: string | number;
  // botones a la derecha del título (IconButton size="xs"); el título no se
  // parte: si no cabe, se corta con «…». Con acciones la raíz es una fila
  actions?: JSX.Element;
  // clases extra para la raíz
  class?: string;
  children: JSX.Element;
}
