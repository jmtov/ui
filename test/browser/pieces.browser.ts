// Avatar, EmptyState, SectionTitle y Skeleton en un navegador de verdad: imágenes
// que cargan o fallan, toques, ancho de pantalla y estilos calculados.
// `bun run test:browser` (BROWSER_ENGINE=webkit para Safari).
import { afterAll, beforeAll, expect, test } from 'bun:test';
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

const abrir = () => page.goto(`${url}pieces.html`);

const caja = async (loc: Locator) => {
  const box = await loc.boundingBox();
  if (!box) throw new Error('el elemento no tiene caja');
  return box;
};

const estilo = (loc: Locator) =>
  loc.evaluate((el) => {
    const s = getComputedStyle(el);
    return {
      width: s.width,
      height: s.height,
      radius: s.borderTopLeftRadius,
    };
  });

test('Avatar sin imagen muestra las iniciales y lleva el nombre', async () => {
  await abrir();
  const avatar = page.getByRole('img', { name: 'Ana Pérez', exact: true });
  expect(await avatar.count()).toBe(1);
  expect(await avatar.innerText()).toBe('AP');
});

test('Avatar quita la @ y toma dos iniciales', async () => {
  await abrir();
  const avatar = page.getByRole('img', {
    name: '@maria lopez garcia',
    exact: true,
  });
  expect(await avatar.innerText()).toBe('ML');
});

test('Avatar con imagen rota cae a las iniciales', async () => {
  // el navegador pide la imagen antes de que el goto termine de cargar
  const pedida = page.waitForRequest((r) => r.url().endsWith('/no-existe.png'));
  await abrir();
  await pedida;
  const avatar = page.getByRole('img', { name: 'Luis Gómez', exact: true });
  expect(await avatar.locator('img').count()).toBe(0);
  expect(await avatar.innerText()).toBe('LG');
});

test('Avatar vuelve a intentar cuando cambia src', async () => {
  await abrir();
  const avatar = page.getByRole('img', { name: 'Rita Soto', exact: true });
  // la foto rota: cae a las iniciales
  expect(await avatar.locator('img').count()).toBe(0);
  expect(await avatar.innerText()).toBe('RS');

  await page.getByRole('button', { name: 'Cambiar foto' }).click();
  await page.waitForFunction(() => {
    const img = document.querySelector<HTMLImageElement>(
      '[aria-label="Rita Soto"] img',
    );
    return !!img && img.complete && img.naturalWidth > 0;
  });
  expect(await avatar.locator('img').count()).toBe(1);
  expect(
    await avatar
      .locator('img')
      .evaluate((el) => (el as HTMLImageElement).naturalWidth),
  ).toBe(64);
});

test('EmptyState llama la acción al tocar el botón', async () => {
  await abrir();
  await page.getByRole('button', { name: 'Agregar movimiento' }).click();
  expect(await page.getByTestId('toques').innerText()).toBe('1');
});

test('EmptyState compacto no agrega un encabezado', async () => {
  await abrir();
  expect(
    await page.locator('#vacio-compacto :is(h1, h2, h3, h4, h5, h6)').count(),
  ).toBe(0);
  expect(await page.locator('#vacio-compacto p').first().innerText()).toBe(
    'Sin gastos',
  );
  // contraste: el normal sí trae su encabezado
  expect(await page.locator('#vacio-normal h2').count()).toBe(1);
});

test('EmptyState compacto baja la acción cuando no cabe al lado del texto', async () => {
  await abrir();
  const titulo = page.locator('#vacio-compacto p').nth(0);
  const descripcion = page.locator('#vacio-compacto p').nth(1);
  const accion = page.getByRole('button', { name: 'Agregar gasto' });
  try {
    // angosto: la acción va bajo la descripción, alineada con el título
    await page.setViewportSize({ width: 280, height: 780 });
    const t = await caja(titulo);
    const d = await caja(descripcion);
    const a = await caja(accion);
    expect(a.y).toBeGreaterThanOrEqual(d.y + d.height - 1);
    expect(Math.abs(a.x - t.x)).toBeLessThan(1);

    // donde cabe (390 y 900px): a la derecha del texto, en la misma franja
    for (const width of [390, 900]) {
      await page.setViewportSize({ width, height: 780 });
      const t2 = await caja(titulo);
      const d2 = await caja(descripcion);
      const a2 = await caja(accion);
      expect(a2.x).toBeGreaterThanOrEqual(t2.x + t2.width - 1);
      expect(a2.y).toBeLessThan(d2.y + d2.height);
    }
  } finally {
    await page.setViewportSize({ width: 390, height: 780 });
  }
});

test('SectionTitle usa el nivel pedido y muestra el contador 0', async () => {
  await abrir();
  const titulo = page.locator('#titulo > *');
  expect(await titulo.evaluate((el) => el.tagName)).toBe('H3');
  expect(await page.locator('#titulo h2').count()).toBe(0);
  expect(await titulo.textContent()).toContain('Pendientes');
  expect(await titulo.locator('span').last().textContent()).toBe('· 0');
});

test('Skeleton toma ancho, alto y radio de las props', async () => {
  await abrir();
  expect(await estilo(page.locator('#hueso [data-part=skeleton]'))).toEqual({
    width: '120px',
    height: '20px',
    radius: '6px',
  });
});

test('Skeleton cambia cuando cambia la prop', async () => {
  await abrir();
  const hueso = page.locator('#cambia [data-part=skeleton]');
  expect(await estilo(hueso)).toMatchObject({ width: '60px', height: '12px' });
  await page.getByRole('button', { name: 'Cambiar tamaño' }).click();
  expect(await estilo(hueso)).toMatchObject({
    width: '120px',
    height: '20px',
  });
});

test('el style de quien lo usa gana en Skeleton', async () => {
  await abrir();
  // --skeleton-w en style gana sobre la prop width
  const porVariable = page.locator('#gana [data-part=skeleton]').nth(0);
  expect((await estilo(porVariable)).width).toBe('30px');
  // width en style gana sobre la prop width
  const porPropiedad = page.locator('#gana [data-part=skeleton]').nth(1);
  expect((await estilo(porPropiedad)).width).toBe('40px');
});
