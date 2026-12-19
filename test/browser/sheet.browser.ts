// `Sheet` en un navegador de verdad: capa superior, foco y toques no existen en
// la prueba de servidor. `bun run test:browser` (BROWSER_ENGINE=webkit para Safari).
import { afterAll, beforeAll, beforeEach, expect, test } from 'bun:test';
import type { Page } from 'playwright-core';
import { type BrowserEnv, startBrowser } from './setup';

/** Más que la salida de la hoja. */
const SETTLE_MS = 600;

let env: BrowserEnv;
let page: Page;
let url: string;

beforeAll(async () => {
  env = await startBrowser();
  page = env.page;
  url = env.url;
}, 30_000);

afterAll(async () => {
  await env?.close();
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

test('una hoja abierta con useOverlay ve el contexto de quien la abrió, aunque este se desmonte', async () => {
  await press('Hoja con contexto');
  // el botón que la abrió ya no está; la hoja sí, con el contexto de la app
  expect(await button('Hoja con contexto').count()).toBe(0);
  expect(
    await page.getByRole('heading', { name: 'Contexto de la app' }).count(),
  ).toBe(1);
  const cleanups = () =>
    page.evaluate(
      () => (window as unknown as { sheetCleanups: number }).sheetCleanups,
    );
  expect(await cleanups()).toBe(0);
  // al cerrarse y terminar de salir, el root de la hoja se descarta
  await press('Cerrar contexto');
  expect(await cleanups()).toBe(1);
});
