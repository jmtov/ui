// `Sheet` en un navegador de verdad: capa superior, foco y toques no existen en
// la prueba de servidor. `bun run test:browser` (BROWSER_ENGINE=webkit para Safari).
import { afterAll, beforeAll, beforeEach, expect, test } from 'bun:test';
import { existsSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';
import { type Browser, chromium, type Page, webkit } from 'playwright-core';
import { createServer, type ViteDevServer } from 'vite';
import solid from 'vite-plugin-solid';

const ROOT = path.join(import.meta.dir, '../..');
/** Más que la salida de la hoja. */
const SETTLE_MS = 600;

let server: ViteDevServer;
let browser: Browser;
let page: Page;
let url: string;

// el Chromium que Playwright ya haya bajado, aunque sea de otra versión
function cachedChromium() {
  const cache = path.join(homedir(), 'Library/Caches/ms-playwright');
  if (!existsSync(cache)) return undefined;
  const newest = readdirSync(cache)
    .filter((name) => name.startsWith('chromium_headless_shell-'))
    .sort()
    .at(-1);
  if (!newest) return undefined;
  const binary = path.join(
    cache,
    newest,
    'chrome-headless-shell-mac-arm64/chrome-headless-shell',
  );
  return existsSync(binary) ? binary : undefined;
}

beforeAll(async () => {
  server = await createServer({
    configFile: false,
    root: path.join(import.meta.dir, 'fixture'),
    plugins: [solid()],
    logLevel: 'error',
    server: { port: 0, host: '127.0.0.1', fs: { allow: [ROOT] } },
  });
  await server.listen();
  const address = server.httpServer?.address();
  if (!address || typeof address === 'string') throw new Error('sin puerto');
  url = `http://127.0.0.1:${address.port}/`;
  browser =
    process.env.BROWSER_ENGINE === 'webkit'
      ? await webkit.launch()
      : await chromium.launch({ executablePath: cachedChromium() });
  page = await browser.newPage({ viewport: { width: 390, height: 780 } });
  page.setDefaultTimeout(2000);
}, 30_000);

afterAll(async () => {
  await browser?.close();
  await server?.close();
});

beforeEach(async () => {
  await page.goto(url);
  // un reset de app que ya rompió el velo, y una barra fija en la capa de la lib
  await page.addStyleTag({
    content: `button { position: relative }
      .bar { position: fixed; inset: auto 0 0; height: 80px; z-index: var(--z-fixed) }`,
  });
});

const settle = () => page.waitForTimeout(SETTLE_MS);
const button = (name: string | RegExp) => page.getByRole('button', { name });
const press = async (name: string) => {
  await button(name).click();
  await settle();
};
const pressEscape = async () => {
  await page.keyboard.press('Escape');
  await settle();
};
const open = () =>
  page.evaluate(() =>
    [...document.querySelectorAll('dialog[open]')].map((d) =>
      d.getAttribute('aria-label'),
    ),
  );
/** ¿Lo que hay en el centro del elemento es el elemento? */
const reachable = (selector: string) =>
  page.evaluate((s) => {
    const el = [...document.querySelectorAll(s)].at(-1) as HTMLElement;
    const r = el.getBoundingClientRect();
    const top = document.elementFromPoint(
      r.x + r.width / 2,
      r.y + r.height / 2,
    );
    return !!top && el.contains(top);
  }, selector);

test('Esc cierra y la página responde durante la salida', async () => {
  await press('Abrir');
  await page.keyboard.press('Escape');
  await button(/Contar/).click({ timeout: 150 });
  expect(await button(/Contar/).innerText()).toBe('Contar: 1');
  await settle();
  expect(await open()).toEqual([]);
});

test('el velo cierra', async () => {
  await press('Abrir');
  await page.mouse.click(195, 30);
  await settle();
  expect(await open()).toEqual([]);
});

test('arrastrar la cabecera cierra', async () => {
  await press('Abrir');
  const box = await page
    .getByRole('heading', { name: 'Primera' })
    .boundingBox();
  if (!box) throw new Error('sin cabecera');
  await page.mouse.move(box.x + 5, box.y + 5);
  await page.mouse.down();
  await page.mouse.move(box.x + 5, box.y + 500, { steps: 60 });
  await page.mouse.up();
  await settle();
  expect(await open()).toEqual([]);
});

test('con dos apiladas, Esc cierra solo la de arriba', async () => {
  await press('Abrir');
  await press('Otra');
  expect(await open()).toEqual(['Primera', 'Segunda']);
  await pressEscape();
  expect(await open()).toEqual(['Primera']);
});

test('el menú de la hoja se toca y Esc no cierra la hoja', async () => {
  await press('Abrir');
  await press('Más');
  await press('Uno');
  expect(await button(/Contar/).innerText()).toBe('Contar: 1');
  await press('Más');
  await pressEscape();
  expect(await button('Uno').isVisible()).toBe(false);
  expect(await open()).toEqual(['Primera']);
});

test('la confirmación queda libre encima de la hoja', async () => {
  await press('Abrir');
  await press('Confirmar');
  expect(await reachable('dialog[open] h2')).toBe(true);
  await press('Cancelar');
  expect(await open()).toEqual(['Primera']);
});

test('el snackbar se toca sobre la hoja y sobrevive al cerrarla', async () => {
  await press('Abrir');
  await press('Avisar');
  await button('Deshacer').click();
  expect(await button(/Contar/).textContent()).toBe('Contar: 1');
  await pressEscape();
  await button('Deshacer').click();
  expect(await button(/Contar/).innerText()).toBe('Contar: 2');
});

test('la salida se anima', async () => {
  await press('Abrir');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(40);
  // a media salida sigue en pantalla, no saltó al final
  const box = await page
    .getByRole('heading', { name: 'Primera' })
    .boundingBox();
  expect(box?.y).toBeLessThan(750);
});

test('al salir queda por encima de una barra fija', async () => {
  await press('Abrir');
  // saliendo deja pasar los toques; se reactivan para ver qué se pinta arriba
  await page.addStyleTag({
    content: 'dialog[data-state="closing"] { pointer-events: auto !important }',
  });
  await page.keyboard.press('Escape');
  const onTop = await page.evaluate(() =>
    document.elementFromPoint(195, 760)?.closest('dialog, .bar'),
  );
  expect(onTop).not.toBeNull();
  expect(
    await page.evaluate(
      () => document.elementFromPoint(195, 760)?.closest('.bar') == null,
    ),
  ).toBe(true);
});

test('sale con su contenido aunque el padre lo vacíe', async () => {
  await press('Con datos');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(40);
  expect(await page.getByLabel('Campo de Luz').count()).toBe(1);
  expect(await page.getByRole('heading', { name: 'Luz' }).count()).toBe(1);
});

test('autofocus={false} no enfoca el campo', async () => {
  await press('Con datos');
  expect(await page.evaluate(() => document.activeElement?.tagName)).not.toBe(
    'INPUT',
  );
});
