import { createSignal } from 'solid-js';

// El tema del playground, en la URL (`?tema=…`) para poder enlazarlo.
export const THEMES = {
  ui: {},
  'colaboradocs claro': { pgTheme: 'colaboradocs' },
  'colaboradocs oscuro': { pgTheme: 'colaboradocs', theme: 'dark' },
} as const satisfies Record<string, { pgTheme?: string; theme?: string }>;

export type ThemeName = keyof typeof THEMES;

const isTheme = (name: string): name is ThemeName => name in THEMES;

function apply(name: ThemeName) {
  const { dataset } = document.documentElement;
  delete dataset.pgTheme;
  delete dataset.theme;
  Object.assign(dataset, THEMES[name]);
}

const fromUrl = new URLSearchParams(window.location.search).get('tema') ?? '';
const initial: ThemeName = isTheme(fromUrl) ? fromUrl : 'ui';
apply(initial);

const [theme, setCurrent] = createSignal<ThemeName>(initial);

export { theme };

export function setTheme(name: ThemeName) {
  const url = new URL(window.location.href);
  url.searchParams.set('tema', name);
  window.history.replaceState(null, '', url);
  apply(name);
  setCurrent(name);
}
