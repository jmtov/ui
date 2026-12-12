// Revisión automática de accesibilidad (axe-core) sobre el playground
// construido: cada página con cada tema. `bun run test:browser`.
import { afterAll, beforeAll, expect, test } from 'bun:test';
import { rmSync } from 'node:fs';
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import axe from 'axe-core';
import type { Page } from 'playwright-core';
import { build, preview } from 'vite';
import { type BrowserEnv, startBrowser } from './setup';

const ROOT = path.join(import.meta.dir, '../..');
const PAGES = [
  'ejemplo',
  'formulario',
  'controles',
  'filas',
  'piezas',
  'capas',
];
const THEMES = ['ui', 'colaboradocs claro', 'colaboradocs oscuro'];

let env: BrowserEnv;
let page: Page;
let url: string;
let outDir: string;
let server: Awaited<ReturnType<typeof preview>>;

beforeAll(async () => {
  env = await startBrowser();
  page = env.page;
  // sin animaciones: el contraste no se mide a media entrada
  await page.emulateMedia({ reducedMotion: 'reduce' });
  outDir = await mkdtemp(path.join(tmpdir(), 'ui-a11y-'));
  await build({
    configFile: path.join(ROOT, 'vite.config.ts'),
    root: ROOT,
    logLevel: 'error',
    build: { outDir },
  });
  server = await preview({
    configFile: false,
    root: ROOT,
    logLevel: 'error',
    build: { outDir },
    preview: { port: 0, host: '127.0.0.1' },
  });
  const address = server.httpServer.address();
  if (!address || typeof address === 'string') throw new Error('sin puerto');
  url = `http://127.0.0.1:${address.port}/`;
}, 60_000);

afterAll(async () => {
  await env?.close();
  await server?.close();
  if (outDir) rmSync(outDir, { recursive: true, force: true });
});

// Visto y sin decidir: cambian el aspecto. `regla` + parte del selector.
const PENDING: [string, string][] = [
  ['color-contrast', '_chip--ok'], // StatusChip «ok» en claro: 4.29 de 4.5
  ['color-contrast', '_value_'], // su valor «bad» en oscuro: 4.34
  ['color-contrast', '_label'], // etiqueta de fila con error en oscuro: 4.34
  ['heading-order', 'group'], // el título de Group es siempre h3
  ['scrollable-region-focusable', 'segmented'], // todo deshabilitado
];

/** Una línea por regla rota, con cuántos y el primero. */
async function problems() {
  await page.addScriptTag({ content: axe.source });
  return page.evaluate(async (pending) => {
    const { violations } = await (window as any).axe.run(document, {
      resultTypes: ['violations'],
    });
    return violations.flatMap((v: any) => {
      const nodes = v.nodes.filter(
        (node: any) =>
          !pending.some(
            ([rule, part]) =>
              rule === v.id && node.target.join(' ').includes(part),
          ),
      );
      if (!nodes.length) return [];
      const why = nodes[0].failureSummary.split('\n')[1]?.trim();
      return `${v.id} ×${nodes.length}: ${nodes[0].target.join(' ')} — ${why}`;
    }) as string[];
  }, PENDING);
}

for (const theme of THEMES)
  for (const name of PAGES)
    test(`${name}, tema ${theme}`, async () => {
      await page.goto(`${url}?tema=${encodeURIComponent(theme)}#${name}`);
      await page.waitForTimeout(400);
      expect(await problems()).toEqual([]);
    });

// la hoja del tema, que es un formulario entero
for (const theme of THEMES)
  test(`hoja del tema, tema ${theme}`, async () => {
    await page.goto(`${url}?tema=${encodeURIComponent(theme)}`);
    await page.getByRole('button', { name: /^Tema:/ }).click();
    await page.locator('.pg__theme').waitFor();
    await page.waitForTimeout(400);
    expect(await problems()).toEqual([]);
  });
