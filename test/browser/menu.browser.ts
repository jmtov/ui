// Menu y la confirmación con tono en un navegador de verdad: el menú se abre,
// elige y cierra; se voltea cerca del borde; y la confirmación pinta su botón.
// `bun run test:browser` (BROWSER_ENGINE=webkit para Safari).
import { afterAll, beforeAll, beforeEach, expect, test } from 'bun:test';
import type { Locator, Page } from 'playwright-core';
import { type BrowserEnv, startBrowser } from './setup';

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
  await page.setViewportSize({ width: 390, height: 780 });
  await page.goto(`${url}menu.html`);
});

const boton = (name: string) => page.getByRole('button', { name, exact: true });
const texto = (id: string) => page.getByTestId(id).innerText();
const menu = () => page.locator('[data-part=menu]');

const caja = async (loc: Locator) => {
  const box = await loc.boundingBox();
  if (!box) throw new Error('el elemento no tiene caja');
  return box;
};

/** Cuántos menús están abiertos ahora (no cuenta los que se están cerrando). */
const menusAbiertos = () =>
  page.evaluate(
    () =>
      [...document.querySelectorAll('[data-part=menu]')].filter((el) =>
        el.matches(':popover-open'),
      ).length,
  );

const esperarMenu = (abierto: boolean) =>
  page.waitForFunction(
    (esperado) =>
      [...document.querySelectorAll('[data-part=menu]')].some((el) =>
        el.matches(':popover-open'),
      ) === esperado,
    abierto,
  );

/** Hasta que el menú cerrado se desmonte (su salida ya terminó). */
const esperarDesmontado = () =>
  page.waitForFunction(
    () => document.querySelectorAll('[data-part=menu]').length === 0,
  );

const abrir = async (name: string) => {
  await boton(name).click();
  await esperarMenu(true);
};

/** El color que el navegador resuelve para una variable del tema. */
const colorDeVariable = (variable: string) =>
  page.evaluate((nombre) => {
    const sonda = document.createElement('span');
    sonda.style.color = `var(${nombre})`;
    document.body.append(sonda);
    const color = getComputedStyle(sonda).color;
    sonda.remove();
    return color;
  }, variable);

const fondoDelBoton = (name: string) =>
  page
    .locator('dialog[open]')
    .getByRole('button', { name, exact: true })
    .evaluate((el) => getComputedStyle(el).backgroundColor);

test('Menu abre con sus grupos y la nota', async () => {
  await abrir('Opciones de la playlist');
  expect(
    await page.getByRole('group', { name: 'Vista', exact: true }).count(),
  ).toBe(1);
  expect(await menu().getByRole('button').count()).toBe(5);
  expect(await menu().innerText()).toContain('Se guarda al instante');
  // la nota es texto, no una opción
  expect(
    await page.getByRole('button', { name: 'Se guarda al instante' }).count(),
  ).toBe(0);
});

test('elegir un ítem llama onSelect y cierra', async () => {
  await abrir('Opciones de la playlist');
  await boton('Compartir').click();
  expect(await texto('elegido')).toBe('Compartir');
  await esperarMenu(false);
  expect(await menusAbiertos()).toBe(0);
});

test('un ítem deshabilitado no hace nada y el menú sigue abierto', async () => {
  await abrir('Opciones de la playlist');
  const item = boton('Desactivada');
  expect(await item.isDisabled()).toBe(true);
  await item.click({ force: true });
  expect(await texto('elegido')).toBe('');
  expect(await menusAbiertos()).toBe(1);
});

test('checked se anuncia con aria-pressed', async () => {
  await abrir('Opciones de la playlist');
  expect(
    await page
      .getByRole('button', { name: /^Por nombre/ })
      .getAttribute('aria-pressed'),
  ).toBe('true');
  expect(
    await page
      .getByRole('button', { name: /^Por fecha/ })
      .getAttribute('aria-pressed'),
  ).toBe('false');
  // sin `checked` no hay atributo: no es un botón de estado
  expect(await boton('Compartir').getAttribute('aria-pressed')).toBe(null);
  // elegir la otra cambia la marca al reabrir
  await page.getByRole('button', { name: /^Por fecha/ }).click();
  expect(await texto('orden')).toBe('fecha');
  await esperarDesmontado();
  await abrir('Opciones de la playlist');
  expect(
    await page
      .getByRole('button', { name: /^Por fecha/ })
      .getAttribute('aria-pressed'),
  ).toBe('true');
});

test('Esc cierra el menú y el clic afuera también', async () => {
  await abrir('Opciones de la playlist');
  await page.keyboard.press('Escape');
  await esperarMenu(false);
  expect(await menusAbiertos()).toBe(0);

  await abrir('Opciones de la playlist');
  await page.mouse.click(20, 700);
  await esperarMenu(false);
  expect(await menusAbiertos()).toBe(0);
});

test('cerca del borde inferior el menú abre hacia arriba y queda dentro de la ventana', async () => {
  await abrir('Abajo');
  const alto = await page.evaluate(() => innerHeight);
  const m = await caja(menu());
  const disparador = await caja(boton('Abajo'));
  expect(m.y).toBeGreaterThanOrEqual(0);
  expect(m.y + m.height).toBeLessThanOrEqual(alto);
  // abre hacia arriba: queda entero encima del botón (WebKit redondea distinto)
  expect(m.y + m.height).toBeLessThanOrEqual(disparador.y + 0.5);
});

test('con poco espacio a ambos lados el menú no se sale y se puede desplazar', async () => {
  await page.setViewportSize({ width: 390, height: 220 });
  await abrir('Medio');
  const alto = await page.evaluate(() => innerHeight);
  const m = await caja(menu());
  expect(m.y).toBeGreaterThanOrEqual(0);
  expect(m.y + m.height).toBeLessThanOrEqual(alto);
  const desplazable = await menu().evaluate((el) => {
    el.scrollTop = 200;
    return el.scrollTop > 0 && el.scrollHeight > el.clientHeight;
  });
  expect(desplazable).toBe(true);
});

test('el trigger con texto es un botón con ese texto', async () => {
  const disparador = page.getByRole('button', {
    name: 'Ordenar la lista',
    exact: true,
  });
  expect(await disparador.evaluate((el) => el.tagName)).toBe('BUTTON');
  expect(await disparador.innerText()).toBe('Ordenar');
  await disparador.click();
  await esperarMenu(true);
  expect(await menusAbiertos()).toBe(1);
});

test('confirm con tone default muestra Confirmar sin rojo', async () => {
  await boton('Confirmación default').click();
  const confirmar = page
    .locator('dialog[open]')
    .getByRole('button', { name: 'Confirmar', exact: true });
  await confirmar.waitFor();
  const rojo = await colorDeVariable('--danger');
  const fg = await colorDeVariable('--fg');
  // que las variables resuelvan a un color: si no, la comparación no prueba nada
  expect(rojo).toMatch(/^rgb/);
  expect(fg).toMatch(/^rgb/);
  const fondo = await fondoDelBoton('Confirmar');
  expect(fondo).toBe(fg);
  expect(fondo).not.toBe(rojo);
});

test('confirm sin tone muestra Eliminar en rojo', async () => {
  await boton('Confirmación sin tono').click();
  const eliminar = page
    .locator('dialog[open]')
    .getByRole('button', { name: 'Eliminar', exact: true });
  await eliminar.waitFor();
  const rojo = await colorDeVariable('--danger');
  expect(rojo).toMatch(/^rgb/);
  expect(await fondoDelBoton('Eliminar')).toBe(rojo);
});
