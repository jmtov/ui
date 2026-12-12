// Genera `src/styles/tokens.css` desde `src/theme/tokens.ts`.
import { $ } from 'bun';
import { componentSections } from '../src/theme/components.utils';
import { toCss } from '../src/theme/css.utils';
import { loadComponents } from '../src/theme/load.utils';
import { SECTIONS } from '../src/theme/tokens';

const target = new URL('../src/styles/tokens.css', import.meta.url).pathname;
const components = (await loadComponents()).map(({ own }) => own);
await Bun.write(target, toCss([...SECTIONS, ...componentSections(components)]));
await $`bunx biome check --write ${target} src/theme`.quiet();
