import { beforeAll, describe, expect, test } from 'bun:test';
import { Glob } from 'bun';
import { loadComponents, SRC } from './load.utils';
import { SECTIONS } from './tokens';
import { assigns, globalNames, reads, usersOf } from './usage.utils';

test('lee lo que usa un CSS, aunque el var( venga partido', () => {
  const css = '.a { x: var(\n --uno, var(--dos)); --_p: var(--_q) }';
  expect(reads(css)).toEqual(['--uno', '--dos']);
});

test('cuenta también a quien la usa por medio de otra', () => {
  const users = usersOf(SECTIONS, {
    Boton: '.a { height: var(--control-size-sm) }',
  });
  expect(users.get('--control-ratio')).toEqual(['Boton']);
  expect(users.get('--font-size-base')).toEqual(['Boton']);
});

// cada componente con archivo propio: lo que usa está declarado, y al revés
const files = await loadComponents();
const globals = globalNames(SECTIONS);

describe('variables por componente', () => {
  test('hay archivos que revisar', () => {
    expect(files.length).toBeGreaterThan(0);
  });

  // declarada en algún archivo (varias se comparten) o puesta por otro CSS
  const known = new Set(files.flatMap(({ own }) => Object.keys(own.tokens)));
  const sheets = [...new Glob('**/*.module.css').scanSync(SRC)];
  const given = new Set<string>();
  beforeAll(async () => {
    // también las que pone el JS (`--kb`, `--marquee-distance`)
    for (const code of new Glob('**/*.{ts,tsx}').scanSync(SRC)) {
      if (code.endsWith('.tokens.ts') || code.includes('.test.')) continue;
      for (const [, name] of (await Bun.file(`${SRC}${code}`).text()).matchAll(
        /'(--[\w-]+)'/g,
      ))
        given.add(name);
    }
    for (const sheet of sheets)
      for (const name of assigns(await Bun.file(`${SRC}${sheet}`).text()))
        given.add(name);
  });

  for (const { file, own } of files) {
    test(file, async () => {
      const base = `${SRC}${file.replace('.tokens.ts', '')}`;
      const css = await Bun.file(`${base}.module.css`).text();
      const declared = Object.keys(own.tokens);
      const undeclared = reads(css).filter(
        (name) => !globals.has(name) && !given.has(name) && !known.has(name),
      );
      expect(undeclared).toEqual([]);
      expect(declared.filter((n) => !reads(css).includes(n as never))).toEqual(
        [],
      );
    });
  }

  test('no queda ninguna sin archivo', async () => {
    const missing = new Set<string>();
    for (const sheet of sheets) {
      const css = await Bun.file(`${SRC}${sheet}`).text();
      for (const name of reads(css))
        if (!globals.has(name) && !given.has(name) && !known.has(name))
          missing.add(name);
    }
    expect([...missing]).toEqual([]);
  });
});
