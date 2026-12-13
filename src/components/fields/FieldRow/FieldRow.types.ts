import type { Component, JSX } from 'solid-js';

// 'div' cuando la fila tiene varios controles, cada uno con su propio label;
// 'button' cuando la fila entera es una acción (con onClick)
export type FieldRowAs = 'label' | 'fieldset' | 'div' | 'button';

interface FieldRowBase {
  label: string;
  /** Ícono delante de la etiqueta. */
  icon?: Component;
  // mensaje de error: debajo de la fila, a todo el ancho
  error?: string;
  // nota debajo de la fila, a todo el ancho; el error la reemplaza mientras hay
  hint?: string;
  // qué significa lo elegido (la fecha escrita, cuántos van); debajo del control,
  // a la derecha. Convive con la nota y el error
  valueText?: string;
  // la etiqueta arriba y el control debajo, a todo el ancho (varios controles)
  stacked?: boolean;
  /** El control se desplaza en horizontal y llega hasta el borde derecho. */
  bleed?: boolean;
  class?: string; // a la raíz
  // clase extra para la etiqueta
  labelClass?: string;
  // aria-hidden en la etiqueta: cuando el control ya tiene su propio aria-label
  labelHidden?: boolean;
  // id del control: con as='div' la etiqueta es <label for>. Con 'label',
  // 'fieldset' o 'button' se ignora (no se anida un label en otro)
  labelFor?: string;
  children: JSX.Element; // el control
}

// con as='button' la fila es un <button type="button">; onClick va a la fila
export interface FieldRowButtonProps extends FieldRowBase {
  as: 'button';
  onClick?: (event: MouseEvent) => void;
  /** Si al tocarla abre una hoja o un menú (para quien lee la pantalla). */
  popup?: 'dialog' | 'menu';
}

// sin as='button' no hay onClick: el tipo lo impide
export interface FieldRowStaticProps extends FieldRowBase {
  as?: Exclude<FieldRowAs, 'button'>; // default "label"
  onClick?: never;
  popup?: never;
}

export type FieldRowProps = FieldRowButtonProps | FieldRowStaticProps;
