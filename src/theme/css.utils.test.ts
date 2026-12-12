import { expect, test } from 'bun:test';
import { componentSections } from './components.utils';
import { toCss } from './css.utils';
import { loadComponents } from './load.utils';
import { SECTIONS } from './tokens';

// biome parte las líneas a su gusto: se compara lo que dice, no cómo
const squash = (css: string) =>
  css.replace(/\s+/g, ' ').replace(/\( /g, '(').replace(/ \)/g, ')');

test('tokens.css es el que genera theme/tokens.ts (bun run tokens)', async () => {
  const file = await Bun.file(
    new URL('../styles/tokens.css', import.meta.url),
  ).text();
  const components = (await loadComponents()).map(({ own }) => own);
  const all = [...SECTIONS, ...componentSections(components)];
  expect(squash(file)).toBe(squash(toCss(all)));
});
