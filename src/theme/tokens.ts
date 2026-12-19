// Las variables globales de la lib: la única fuente. De acá salen
// `styles/tokens.css` (con `bun run tokens`) y la hoja del tema del playground.
import type { Section } from './theme.types';
import {
  fade,
  mix,
  ms,
  num,
  palette,
  percent,
  px,
  raw,
  ref,
  rem,
  scaled,
  times,
} from './values.utils';

export const SECTIONS: Section[] = [
  {
    title: 'Paleta',
    note: 'La pone el tema de la app (ver themes/dark.css).',
    tokens: {
      '--bg': { value: palette, use: 'La página' },
      '--fg': { value: palette, use: 'La letra y los trazos que deben verse' },
      '--accent': { value: palette, use: 'Lo que destaca' },
      '--on-accent': { value: palette, use: 'Texto sobre --accent' },
      '--success': { value: palette, use: 'Lo terminado' },
      '--warning': { value: palette, use: 'Avisos' },
      '--danger': { value: palette, use: 'Lo destructivo o con error' },
      '--on-danger': { value: palette, use: 'Texto sobre --danger' },
    },
  },
  {
    title: 'Colores derivados',
    tokens: {
      '--muted': {
        value: mix('--fg', 60, '--bg'),
        use: 'Texto secundario',
        step: 1,
      },
      '--faint': { value: ref('--muted'), use: 'Lo más tenue que se lee' },
      '--scrim': {
        value: raw('rgb(0 0 0 / 45%)'),
        use: 'Velo tras una hoja modal',
      },
    },
  },
  {
    title: 'Trazos',
    note: 'Se eligen por lo que rodean, no por cómo se ven.',
    tokens: {
      '--line': {
        value: fade('--fg', 5),
        use: 'Lo que separa o contiene: divisores, tarjetas, filas, hojas, avisos',
        step: 1,
      },
      '--border': {
        value: ref('--line'),
        use: 'El contorno de lo que se toca o se escribe',
      },
      '--border-w': { value: px(1), use: 'Ancho de casi todo borde', step: 1 },
      '--border-w-strong': { value: px(2), use: 'Aro de foco', step: 1 },
    },
  },
  {
    title: 'Fuentes',
    note: 'La base es la unidad y cada tamaño, un múltiplo suyo.',
    tokens: {
      '--font-size-base': {
        value: rem(1),
        use: 'La unidad del texto',
        step: 0.0625,
      },
      '--font-size-xxs': {
        value: times('--font-size-base', 0.625),
        step: 0.025,
      },
      '--font-size-xs': { value: times('--font-size-base', 0.75), step: 0.025 },
      '--font-size-sm': {
        value: times('--font-size-base', 0.875),
        step: 0.025,
      },
      '--font-size-md': { value: ref('--font-size-base') },
      '--font-size-lg': {
        value: times('--font-size-base', 1.125),
        step: 0.025,
      },
      '--font-size-xl': { value: times('--font-size-base', 1.25), step: 0.025 },
      '--title-size-lg': {
        value: times('--font-size-xl', 2),
        use: 'Título de una pantalla de nivel superior',
        step: 0.05,
      },
      '--title-size-sm': {
        value: ref('--font-size-xl'),
        use: 'Título de una pantalla de detalle',
      },
      '--font-scale-detail': {
        value: raw('0.7em'),
        use: 'Relativo al texto que lo rodea',
      },
      '--font-scale-secondary': { value: raw('0.8em') },
      '--font-scale-code': { value: raw('0.5em') },
      '--font-weight-medium': { value: num(500), step: 100 },
      '--font-weight-semibold': { value: num(600), step: 100 },
      '--font-weight-bold': { value: num(700), step: 100 },
      '--leading-tight': { value: num(1.25), step: 0.05 },
      '--leading-normal': { value: num(1.4), step: 0.05 },
    },
  },
  {
    title: 'Superficies',
    note: 'Todo fondo sale de una de estas.',
    tokens: {
      '--surface-page': { value: ref('--bg'), use: 'La página' },
      '--surface-opacity': {
        value: percent(80),
        use: 'Cuánto de --surface se ve (100 = opaco)',
        step: 5,
      },
      '--surface': {
        value: raw(
          'color-mix(in srgb, color-mix(in srgb, var(--surface-page), var(--fg) 3%) var(--surface-opacity), transparent)',
        ),
        use: 'Lo que se levanta de la página: tarjetas, filas, controles',
      },
      '--surface-glass': {
        value: raw('color-mix(in srgb, var(--surface-page), transparent 70%)'),
        use: 'Lo que flota con blur: header, navbar y menús',
      },
      '--surface-glass-strong': {
        value: raw('color-mix(in srgb, var(--surface-page), transparent 10%)'),
        use: 'El de la hoja y el aviso',
      },
      '--surface-inset': {
        value: mix('--fg', 5, 'transparent'),
        use: 'Lo que va dentro de una superficie',
        step: 1,
      },
      '--surface-hover': {
        value: mix('--fg', 5, 'transparent'),
        use: 'Al pasar o tocar',
        step: 1,
      },
      '--surface-hover-strong': {
        value: mix('--fg', 10, 'transparent'),
        step: 1,
      },
      '--surface-selected': { value: ref('--surface-hover-strong') },
      '--surface-glass-filter': { value: raw('blur(0.5rem)') },
    },
  },
  {
    title: 'Radios',
    note: 'Por rol; un componente puede salirse con su propia variable.',
    tokens: {
      '--radius-action': { value: rem(2), use: 'Lo que se toca', step: 0.25 },
      '--radius-menu': {
        value: rem(1.5),
        use: 'El contenedor de un menú',
        step: 0.25,
      },
      '--radius-surface': {
        value: rem(2),
        use: 'Hojas y barra de navegación',
        step: 0.25,
      },
      '--radius-pill': { value: rem(999), use: 'Lo que siempre es píldora' },
    },
  },
  {
    title: 'Espaciados y medidas',
    tokens: {
      '--space-scale': {
        value: num(1),
        use: 'Estira o comprime toda la escala',
        step: 0.05,
      },
      '--space-1': { value: scaled(0.25, 'rem', '--space-scale'), step: 0.125 },
      '--space-2': { value: scaled(0.5, 'rem', '--space-scale'), step: 0.125 },
      '--space-3': { value: scaled(0.75, 'rem', '--space-scale'), step: 0.125 },
      '--space-4': { value: scaled(1, 'rem', '--space-scale'), step: 0.125 },
      '--space-5': { value: scaled(1.25, 'rem', '--space-scale'), step: 0.125 },
      '--space-6': { value: scaled(1.5, 'rem', '--space-scale'), step: 0.125 },
      '--space-7': { value: scaled(2, 'rem', '--space-scale'), step: 0.125 },
      '--gutter': {
        value: rem(1),
        use: 'Margen a los lados de las pantallas',
        step: 0.25,
      },
      '--gutter-left': {
        value: ref('--gutter'),
        use: 'Margen izquierdo (una app con --gutter de dos valores lo separa)',
      },
      '--gutter-right': {
        value: ref('--gutter'),
        use: 'Margen derecho (una app con --gutter de dos valores lo separa)',
      },
      '--safe-top': {
        value: raw('env(safe-area-inset-top, 0px)'),
        use: 'Área segura del teléfono arriba (notch, barra de estado); 0 donde no hay. La respeta `SafeArea`',
      },
      '--safe-right': {
        value: raw('env(safe-area-inset-right, 0px)'),
        use: 'Área segura del teléfono a la derecha',
      },
      '--safe-bottom': {
        value: raw('env(safe-area-inset-bottom, 0px)'),
        use: 'Área segura del teléfono abajo (indicador de inicio)',
      },
      '--safe-left': {
        value: raw('env(safe-area-inset-left, 0px)'),
        use: 'Área segura del teléfono a la izquierda',
      },
      '--bottom-padding': { value: rem(1.25), use: 'Aire al pie', step: 0.25 },
    },
  },
  {
    title: 'Controles',
    note: 'Alto mínimo de lo que se toca: tantas veces su letra.',
    tokens: {
      '--control-ratio': {
        value: num(2.75),
        use: 'Cuántas veces su letra mide de alto',
        step: 0.05,
      },
      '--control-size-sm': {
        value: times('--font-size-sm', '--control-ratio'),
      },
      '--control-size-md': {
        value: times('--font-size-md', '--control-ratio'),
      },
      '--control-size-lg': {
        value: times('--font-size-lg', '--control-ratio'),
      },
    },
  },
  {
    title: 'Sombras y capas',
    note: 'Una banda de 100 por tipo de capa.',
    tokens: {
      '--shadow-menu': {
        value: raw('0 0.5rem 2rem rgb(0 0 0 / 40%)'),
        use: 'Bajo un menú abierto',
      },
      '--shadow-sheet': {
        value: raw('0 -10px 40px rgb(0 0 0 / 45%)'),
        use: 'Sobre la hoja inferior',
      },
      '--z-sticky': {
        value: num(100),
        use: 'Se pega dentro de su scroll',
        step: 10,
      },
      '--z-fixed': { value: num(200), use: 'Headers y barras fijas', step: 10 },
      '--z-sheet': { value: num(300), use: 'La hoja al salir', step: 10 },
      '--z-snackbar': { value: num(400), use: 'Avisos flotantes', step: 10 },
    },
  },
  {
    title: 'Movimiento',
    tokens: {
      '--duration-fast': { value: ms(100), step: 10 },
      '--duration-base': { value: ms(150), step: 10, use: 'Color y opacidad' },
      '--duration-medium': { value: ms(200), step: 10 },
      '--duration-slow': { value: ms(250), step: 10 },
      '--ease': { value: raw('ease'), use: 'Color y opacidad' },
      '--ease-smooth': {
        value: raw('cubic-bezier(0.25, 1, 0.5, 1)'),
        use: 'Desplazamientos',
      },
    },
  },
];
