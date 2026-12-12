// Lee el CSS de la lib y los archivos de cada componente.
import { componentSections } from '../../src/theme/components.utils';
import type { ComponentTokens } from '../../src/theme/theme.types';
import { SECTIONS } from '../../src/theme/tokens';
import { globalNames, reads, usersOf } from '../../src/theme/usage.utils';

const sheets = import.meta.glob<string>('../../src/**/*.module.css', {
  query: '?raw',
  import: 'default',
  eager: true,
});
const files = import.meta.glob<ComponentTokens>('../../src/**/*.tokens.ts', {
  import: 'default',
  eager: true,
});

const nameOf = (path: string) =>
  path.split('/').at(-1)?.replace('.module.css', '') ?? path;

const byComponent = Object.fromEntries(
  Object.entries(sheets).map(([path, css]) => [nameOf(path), css]),
);

export const USERS = usersOf(
  [...SECTIONS, ...componentSections(Object.values(files))],
  byComponent,
);

const globals = globalNames(SECTIONS);

/** Los que ya tienen archivo, con las globales que leen. */
export const COMPONENTS = Object.values(files)
  .map((own) => ({
    ...own,
    inherits: reads(byComponent[own.component] ?? '')
      .filter((name) => globals.has(name))
      .sort(),
  }))
  .sort((a, b) => a.component.localeCompare(b.component));
