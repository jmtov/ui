// El playground construido: ninguna página desborda a lo ancho y la hoja del
// tema abre cada editor sin errores. `bun run test:browser`.
import { afterAll, beforeAll, expect, test } from 'bun:test';
import { rmSync } from 'node:fs';
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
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

let env: BrowserEnv;
let page: Page;
let url: string;
let outDir: string;
let server: Awaited<ReturnType<typeof preview>>;
const errors: string[] = [];

beforeAll(async () => {
  env = await startBrowser();
  page = env.page;
  outDir = await mkdtemp(path.join(tmpdir(), 'ui-playground-'));
  const config = path.join(ROOT, 'vite.config.ts');
  await build({
    configFile: config,
    root: ROOT,
    logLevel: 'error',
    build: { outDir, minify: false },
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
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
}, 60_000);

afterAll(async () => {
  await env?.close();
  await server?.close();
  if (outDir) rmSync(outDir, { recursive: true, force: true });
});

const wait = (ms: number) => page.waitForTimeout(ms);
/** Cuánto sobresale, y quién, para que el fallo lo diga. */
const overflow = () =>
  page.evaluate(() => {
    const extra = document.documentElement.scrollWidth - innerWidth;
    if (extra <= 0) return '';
    const who = [...document.querySelectorAll<HTMLElement>('.pg *')].find(
      (el) => el.getBoundingClientRect().right > innerWidth + 0.5,
    );
    return `${extra}px: ${who?.tagName} ${who?.className}`;
  });

for (const width of [320, 390, 1280]) {
  test(`ninguna página desborda a ${width}px`, async () => {
    await page.setViewportSize({ width, height: 780 });
    const found: string[] = [];
    for (const name of PAGES) {
      await page.goto(`${url}#${name}`);
      await wait(400);
      const extra = await overflow();
      if (extra) found.push(`${name} ${extra}`);
    }
    expect(found).toEqual([]);
    expect(errors).toEqual([]);
  });
}

const openTheme = async (width: number) => {
  await page.setViewportSize({ width, height: 780 });
  await page.goto(url);
  await page.getByRole('button', { name: /^Tema:/ }).click();
  await page.locator('.pg__theme').waitFor();
  await wait(600);
};

/** El cuerpo de la hoja de arriba no se desplaza de costado. */
const sheetOverflow = () =>
  page.evaluate(() => {
    const dialog = [...document.querySelectorAll('dialog[open]')].at(-1);
    return [...(dialog?.querySelectorAll('*') ?? [])]
      .filter((el) => {
        const { overflowY } = getComputedStyle(el);
        return (
          (overflowY === 'auto' || overflowY === 'scroll') &&
          el.scrollWidth > el.clientWidth + 1
        );
      })
      .map((el) => `${el.className}: ${el.scrollWidth - el.clientWidth}px`);
  });

for (const width of [390, 1280]) {
  test(`la hoja del tema no desborda a ${width}px, con todo desplegado`, async () => {
    await openTheme(width);
    const toggles = page.locator('.pg__theme [data-part=collapsible-toggle]');
    const count = await toggles.count();
    expect(count).toBeGreaterThan(20);
    for (let i = 0; i < count; i++)
      await toggles.nth(i).evaluate((el) => (el as HTMLElement).click());
    await wait(600);
    expect(await sheetOverflow()).toEqual([]);
    expect(errors).toEqual([]);
  }, 30_000);
}

// una variable por cada clase de editor
for (const name of [
  '--muted',
  '--line',
  '--control-size-md',
  '--ease',
  '--shadow-menu',
  '--gutter',
]) {
  test(`${name} abre su hoja sin errores ni desborde`, async () => {
    await openTheme(390);
    const row = page
      .locator('.pg__theme button[data-part=field-row]')
      .filter({ has: page.getByText(name, { exact: true }) })
      .first();
    await row.evaluate((el) => (el as HTMLElement).click());
    await wait(700);
    expect(await page.locator('dialog[open]').count()).toBe(2);
    expect(await sheetOverflow()).toEqual([]);
    expect(errors).toEqual([]);
    await page.keyboard.press('Escape');
    await wait(500);
    expect(await page.locator('dialog[open]').count()).toBe(1);
  });
}

test('cambiar la función de un color escribe la variable en :root', async () => {
  await openTheme(1280);
  await page
    .locator('.pg__theme button[data-part=field-row]')
    .filter({ has: page.getByText('--muted', { exact: true }) })
    .first()
    .click();
  await wait(700);
  const percent = page.locator('dialog[open]').last().locator('input').first();
  await percent.fill('30');
  await percent.press('Tab');
  const value = await page.evaluate(() =>
    document.documentElement.style.getPropertyValue('--muted'),
  );
  expect(value).toContain('30%');
});
