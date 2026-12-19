import type { Component, JSX } from 'solid-js';
import type { ButtonVariant } from '../Button/Button.types';

export interface MenuItem {
  label: string;
  icon?: Component;
  // línea chica debajo del texto
  description?: string;
  // 'danger' (rojo) para lo que elimina o descarta
  tone?: 'default' | 'danger';
  // opción elegida (toggle): se anuncia con aria-pressed
  checked?: boolean;
  disabled?: boolean;
  onSelect: () => void;
}

export interface MenuGroup {
  // encabezado pequeño y apagado; la línea entre grupos va aunque no tenga
  label?: string;
  items: MenuItem[];
}

// Lo que pinta el menú abierto. Lo arma `Menu` y lo recibe `overlay.menu`.
export interface MenuContent {
  groups: MenuGroup[];
  note?: string;
  // lo que va arriba de las opciones (quién es la persona, por ejemplo)
  header?: () => JSX.Element;
}

interface MenuBaseProps {
  label: string; // aria-label del trigger
  note?: string; // texto al pie del menú, no seleccionable
  // sin `label`: botón de ícono (Ellipsis por defecto). Con `label`: botón con
  // ese texto e ícono.
  // `variant` solo vale con `label` (el botón con texto)
  // `size: 'xxs'` solo existe en el botón de ícono (el Button no lo tiene)
  trigger?:
    | {
        icon?: Component;
        label?: undefined;
        size?: 'xxs' | 'xs' | 'sm' | 'md';
        variant?: undefined;
      }
    | {
        icon?: Component;
        label: string;
        size?: 'xs' | 'sm' | 'md';
        variant?: ButtonVariant;
      };
  header?: () => JSX.Element;
  onOpen?: () => void; // al tocar el botón, antes de abrir (pedir datos)
  class?: string; // al envoltorio
}

// Usa `items` o `groups`, no los dos.
export type MenuProps = MenuBaseProps &
  (
    | { items?: MenuItem[]; groups?: never }
    | { groups?: MenuGroup[]; items?: never }
  );
