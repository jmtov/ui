// TextRow, SegmentedControl, Group y ScreenHeader en un navegador de verdad:
// foco, selección, toques y estilos calculados. `bun run test:browser`
// (BROWSER_ENGINE=webkit para Safari).
import { afterAll, beforeAll, beforeEach, expect, test } from 'bun:test';
import type { Page } from 'playwright-core';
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
  await page.goto(`${url}fields.html`);
});

const valor = (id: string) => page.getByTestId(id).innerText();
const focused = () =>
  page.evaluate(() => {
    const el = document.activeElement;
    return {
      tag: el?.tagName ?? null,
      row: el?.closest('[data-part=field-row]')?.textContent ?? null,
    };
  });
const opcion = (grupo: string, name: string) =>
  page
    .getByRole('group', { name: grupo })
    .getByRole('button', { name, exact: true });

test('escribir en TextRow entrega el texto', async () => {
  await page.getByLabel('Nombre').click();
  await page.keyboard.type('Ana');
  expect(await valor('nombre')).toBe('Ana');
});

test('tocar la etiqueta de TextRow enfoca el campo', async () => {
  await page.getByText('Nombre', { exact: true }).click();
  expect(await focused()).toEqual({ tag: 'INPUT', row: 'Nombre' });
});

test('selectOnFocus deja el valor seleccionado y escribir lo reemplaza', async () => {
  await page.getByLabel('Monto').click();
  const seleccion = await page.getByLabel('Monto').evaluate((el) => {
    const input = el as HTMLInputElement;
    return [input.selectionStart, input.selectionEnd, input.value.length];
  });
  expect(seleccion).toEqual([0, 2, 2]);
  await page.keyboard.type('5');
  expect(await valor('monto')).toBe('5');
});

test('el onFocus de la app se sigue llamando', async () => {
  expect(await valor('foco')).toBe('0');
  await page.getByLabel('Monto').click();
  expect(await valor('foco')).toBe('1');
});

test('SegmentedControl marca solo la opción elegida', async () => {
  const estado = async () => [
    await opcion('Vista', 'Día').getAttribute('aria-pressed'),
    await opcion('Vista', 'Semana').getAttribute('aria-pressed'),
    await opcion('Vista', 'Mes').getAttribute('aria-pressed'),
  ];
  expect(await estado()).toEqual(['false', 'true', 'false']);
  await opcion('Vista', 'Mes').click();
  expect(await estado()).toEqual(['false', 'false', 'true']);
  expect(await valor('modo')).toBe('mes');
});

test('SegmentedControl deshabilitado no cambia', async () => {
  const mes = opcion('Bloqueado', 'Mes');
  const dia = opcion('Bloqueado', 'Día');
  expect(await mes.isDisabled()).toBe(true);
  await mes.click({ force: true });
  expect(await dia.getAttribute('aria-pressed')).toBe('true');
  expect(await mes.getAttribute('aria-pressed')).toBe('false');
});

test('el grupo de SegmentedControl tiene nombre accesible', async () => {
  expect(await page.getByRole('group', { name: 'Vista' }).count()).toBe(1);
});

test('Group solo redondea la primera y la última fila', async () => {
  const filas = await page
    .locator('#tres [data-part=field-row]')
    .evaluateAll((els) =>
      els.map((el) => {
        const s = getComputedStyle(el);
        return {
          top: [s.borderTopLeftRadius, s.borderTopRightRadius],
          bottom: [s.borderBottomLeftRadius, s.borderBottomRightRadius],
        };
      }),
    );
  expect(filas).toHaveLength(3);
  const redondeado = (r: string[]) => r.every((v) => v !== '0px');
  const recto = (r: string[]) => r.every((v) => v === '0px');
  const [primera, medio, ultima] = filas;
  if (!primera || !medio || !ultima) throw new Error('faltan filas');
  expect(redondeado(primera.top)).toBe(true);
  expect(recto(primera.bottom)).toBe(true);
  expect(recto(medio.top)).toBe(true);
  expect(recto(medio.bottom)).toBe(true);
  expect(recto(ultima.top)).toBe(true);
  expect(redondeado(ultima.bottom)).toBe(true);
});

test('ScreenHeader expone data-part', async () => {
  expect(await page.locator('[data-part=screen-header]').count()).toBe(1);
  expect(
    await page
      .locator('[data-part=screen-header] [data-part=screen-header-content]')
      .count(),
  ).toBe(1);
});
