// FieldRow, FieldInput, TextRow, PickerRow y Row en un navegador de verdad:
// errores, atributos nativos, selector de fecha, y qué es cada fila (div, botón
// o enlace) con sus clics. `bun run test:browser` (BROWSER_ENGINE=webkit para Safari).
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
  // los mensajes de una fila se despliegan animados, también al cargar: aquí
  // se mide el estado final
  await page.emulateMedia({ reducedMotion: 'reduce' });
}, 30_000);

afterAll(async () => {
  await env?.close();
});

beforeEach(async () => {
  await page.goto(`${url}rows.html`);
});

const caja = async (loc: Locator) => {
  const box = await loc.boundingBox();
  if (!box) throw new Error('el elemento no tiene caja');
  return box;
};

const texto = (id: string) => page.getByTestId(id).innerText();

test('FieldRow muestra el error con role alert sin cambiar el alto de la fila', async () => {
  const alerta = page.locator('#con-error').getByRole('alert');
  expect(await alerta.count()).toBe(1);
  expect(await alerta.innerText()).toBe('Falta el monto');
  expect(await alerta.getAttribute('data-part')).toBe('field-row-error');

  // la línea del control mide lo mismo con y sin error
  const sin = await caja(page.locator('#sin-error input'));
  const con = await caja(page.locator('#con-error input'));
  expect(con.height).toBe(sin.height);

  // el error va debajo del control y dentro de la raíz de la fila
  const error = await caja(alerta);
  const raiz = await caja(page.locator('#con-error [data-part=field-row]'));
  // el mensaje puede subir hasta 4px sobre la línea de la fila
  expect(error.y).toBeGreaterThanOrEqual(con.y + con.height - 4);
  expect(error.y + error.height).toBeLessThanOrEqual(raiz.y + raiz.height);
  expect(error.x).toBeGreaterThanOrEqual(raiz.x);
  expect(error.x + error.width).toBeLessThanOrEqual(raiz.x + raiz.width);
  // ocupa todo el ancho de la fila (menos el padding)
  expect(error.width).toBeGreaterThan(raiz.width * 0.9);
});

test('Group sigue redondeando la última fila cuando lleva error', async () => {
  const filas = await page
    .locator('#grupo [data-part=field-row]')
    .evaluateAll((els) =>
      els.map((el) => {
        const s = getComputedStyle(el);
        return {
          hijoUltimo: el.parentElement?.lastElementChild === el,
          bottom: [s.borderBottomLeftRadius, s.borderBottomRightRadius],
          top: [s.borderTopLeftRadius, s.borderTopRightRadius],
          fondo: s.backgroundColor,
        };
      }),
    );
  expect(filas).toHaveLength(2);
  const [primera, ultima] = filas;
  if (!primera || !ultima) throw new Error('faltan filas');
  // la raíz de la última fila sigue siendo el último hijo de la tarjeta
  expect(ultima.hijoUltimo).toBe(true);
  expect(ultima.fondo).not.toBe('rgba(0, 0, 0, 0)');
  expect(ultima.bottom.every((v) => v !== '0px')).toBe(true);
  expect(ultima.top.every((v) => v === '0px')).toBe(true);
  expect(primera.top.every((v) => v !== '0px')).toBe(true);
  expect(primera.bottom.every((v) => v === '0px')).toBe(true);
});

test('TextRow con error marca aria-invalid', async () => {
  const con = page.locator('#texto-error input');
  const sin = page.locator('#texto-ok input');
  expect(await con.getAttribute('aria-invalid')).toBe('true');
  expect(await sin.getAttribute('aria-invalid')).toBeNull();
  expect(await page.locator('#texto-error [role=alert]').innerText()).toBe(
    'Obligatorio',
  );
});

test('FieldInput pasa los atributos nativos', async () => {
  const campo = page.getByLabel('Cantidad', { exact: true });
  expect(await campo.getAttribute('name')).toBe('cantidad');
  expect(await campo.getAttribute('placeholder')).toBe('0');
  expect(await campo.getAttribute('inputmode')).toBe('decimal');
  expect(await campo.getAttribute('maxlength')).toBe('5');
  expect(await campo.getAttribute('data-x')).toBe('1');
  expect(await campo.getAttribute('aria-describedby')).toBe('ayuda-campo');
  // class se suma a la del campo, no la reemplaza
  const clases = (await campo.getAttribute('class')) ?? '';
  expect(clases).toContain('extra');
  expect(clases.trim().split(/\s+/).length).toBeGreaterThanOrEqual(2);
});

test('PickerRow entrega la fecha elegida', async () => {
  await page.locator('#picker input[type=date]').fill('2026-03-04');
  expect(await texto('fecha')).toBe('2026-03-04');
  expect(
    await page
      .locator('#picker [data-part=picker-row-value] span')
      .first()
      .innerText(),
  ).toBe('2026-03-04');
});

test('PickerRow muestra el texto y el input queda invisible encima', async () => {
  const texto = page
    .locator('#picker [data-part=picker-row-value] > span')
    .first();
  const input = page.locator('#picker input[type=date]');
  expect(await texto.isVisible()).toBe(true);
  expect(await input.evaluate((el) => getComputedStyle(el).opacity)).toBe('0');
  const a = await caja(texto);
  const b = await caja(input);
  // el control ocupa el mismo sitio que el texto: lo recibe el toque
  expect(b.x).toBeLessThanOrEqual(a.x + a.width);
  expect(b.x + b.width).toBeGreaterThanOrEqual(a.x);
  expect(b.y).toBeLessThanOrEqual(a.y + a.height);
  expect(b.y + b.height).toBeGreaterThanOrEqual(a.y);
});

test('tocar la etiqueta de PickerRow enfoca el input', async () => {
  await page.getByText('Hora', { exact: true }).click();
  const foco = await page.evaluate(() => {
    const el = document.activeElement as HTMLInputElement | null;
    return { tag: el?.tagName ?? null, tipo: el?.type ?? null };
  });
  expect(foco).toEqual({ tag: 'INPUT', tipo: 'time' });
});

test('Row sin acción no es botón ni enlace', async () => {
  const fila = page.locator('#solo [data-part=row]');
  expect(await fila.evaluate((el) => el.tagName)).toBe('DIV');
  expect(
    await page.getByRole('button', { name: /^Solo informativa/ }).count(),
  ).toBe(0);
  expect(
    await page.getByRole('link', { name: /^Solo informativa/ }).count(),
  ).toBe(0);
});

test('Row con onClick es un botón y lo llama', async () => {
  const boton = page.getByRole('button', { name: /^Botón/ });
  expect(await boton.getAttribute('type')).toBe('button');
  await boton.click();
  expect(await texto('boton-clics')).toBe('1');
});

test('Row con href es un enlace y un clic normal llama onClick sin navegar', async () => {
  const enlace = page.getByRole('link', { name: /^Enlace/ });
  expect(await enlace.evaluate((el) => el.tagName)).toBe('A');
  expect(await enlace.getAttribute('href')).toBe('/destino-prueba.html');
  const antes = page.url();
  await enlace.click();
  // dejamos correr la navegación si la hubiera: la URL tiene que seguir igual
  await page.waitForTimeout(200);
  expect(await texto('enlace-clics')).toBe('1');
  expect(page.url()).toBe(antes);
});

test('Row deshabilitada no llama onClick', async () => {
  const fila = page.getByRole('button', { name: /^Deshabilitada/ });
  expect(await fila.isDisabled()).toBe(true);
  await fila.click({ force: true });
  expect(await texto('deshabilitada-clics')).toBe('0');
});

test('el trailing de Row no dispara la acción de la fila', async () => {
  await page.getByRole('button', { name: 'Más', exact: true }).click();
  expect(await texto('trailing-clics')).toBe('1');
  expect(await texto('fila-clics')).toBe('0');
  // el trailing es hermano del área principal, no hijo
  const anidado = await page
    .locator('#con-trailing [data-part=row] button button')
    .count();
  expect(anidado).toBe(0);
});

test('FieldRow como botón ocupa la fila y llama onClick', async () => {
  const fila = page.locator('#fila-boton [data-part=field-row]');
  expect(await fila.evaluate((el) => el.tagName)).toBe('BUTTON');
  expect(await fila.getAttribute('type')).toBe('button');
  // ocupa todo el ancho de su contenedor
  const raiz = await caja(page.locator('#fila-boton'));
  const boton = await caja(fila);
  expect(Math.abs(boton.width - raiz.width)).toBeLessThan(1);
  await fila.click();
  expect(await texto('fila-boton-clics')).toBe('1');
});

test('FieldRow con labelFor enfoca el control al tocar la etiqueta', async () => {
  const etiqueta = page.locator('#etiqueta-for label');
  expect(await etiqueta.getAttribute('for')).toBe('rango-desde');
  await etiqueta.click();
  const foco = await page.evaluate(() => document.activeElement?.id ?? null);
  expect(foco).toBe('rango-desde');
});

test('FieldRow con labelClass suma la clase a la etiqueta', async () => {
  const etiqueta = page.locator('#etiqueta-clase .extra-etiqueta');
  expect(await etiqueta.count()).toBe(1);
  expect(await etiqueta.innerText()).toBe('Clase');
  // suma a la clase de la fila, no la reemplaza
  const clases = (await etiqueta.getAttribute('class')) ?? '';
  expect(clases.trim().split(/\s+/).length).toBeGreaterThanOrEqual(2);
});

test('FieldRow con labelHidden oculta la etiqueta a lectores de pantalla', async () => {
  const etiqueta = page.locator('#etiqueta-oculta label');
  expect(await etiqueta.getAttribute('aria-hidden')).toBe('true');
  // sigue visible para quien ve la pantalla
  expect(await etiqueta.isVisible()).toBe(true);
  // el control se llama por su aria-label, no por la etiqueta oculta
  expect(
    await page
      .getByRole('textbox', { name: 'Nombre accesible', exact: true })
      .count(),
  ).toBe(1);
});

test('FieldRow con error mantiene la etiqueta centrada con el control', async () => {
  // centro del texto de la etiqueta, no de su caja
  const centroTexto = (id: string) =>
    page
      .locator(`${id} [data-part=field-row] > span`)
      .first()
      .evaluate((el) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        const box = range.getBoundingClientRect();
        return box.y + box.height / 2;
      });
  for (const id of ['#sin-error', '#con-error']) {
    const control = await caja(page.locator(`${id} input`));
    const centro = control.y + control.height / 2;
    expect(Math.abs((await centroTexto(id)) - centro)).toBeLessThan(2);
  }
});

test('Group pinta la línea entre filas con --group-line', async () => {
  const card = page.locator('#grupo [data-part=group] > div');
  const fondo = () =>
    card.evaluate((el) => getComputedStyle(el).backgroundColor);
  // por defecto se ve: no es transparente
  expect(await fondo()).not.toBe('rgba(0, 0, 0, 0)');
  await page.locator('#grupo').evaluate((el) => {
    (el as HTMLElement).style.setProperty('--group-line', 'rgb(255, 0, 0)');
  });
  expect(await fondo()).toBe('rgb(255, 0, 0)');
});

test('Group y FieldRow exponen sus partes para el tema', async () => {
  const grupo = page.locator('#grupo [data-part=group]');
  expect(await grupo.locator('[data-part=group-title]').count()).toBe(1);
  expect(await grupo.locator('[data-part=field-row-label]').count()).toBe(2);
  // solo la fila con error lleva data-invalid
  const invalidas = grupo.locator('[data-part=field-row][data-invalid]');
  expect(await invalidas.count()).toBe(1);
  expect(await invalidas.innerText()).toContain('Hay un problema');
});

test('Group toma el redondeo del tema', async () => {
  const card = page.locator('#grupo [data-part=group] > div');
  const radio = () =>
    card.evaluate((el) => getComputedStyle(el).borderTopLeftRadius);
  expect(await radio()).not.toBe('0px');
  await page.locator('#grupo').evaluate((el) => {
    (el as HTMLElement).style.setProperty('--radius-surface', '0px');
  });
  expect(await radio()).toBe('0px');
});

test('la nota del grupo y el error son HelperText, con icono solo en el error', async () => {
  const grupo = page.locator('#grupo');
  const nota = grupo.locator('[data-part=group-hint]');
  const error = grupo.locator('[data-part=field-row-error]');
  expect(await nota.getAttribute('data-tone')).toBe('muted');
  expect(await error.getAttribute('data-tone')).toBe('danger');
  expect(await nota.locator('svg').count()).toBe(0);
  expect(await error.locator('svg').count()).toBe(0);
  expect(
    await grupo.locator('[data-part=field-row-error-icon] svg').count(),
  ).toBe(1);
  // la nota queda alineada con las etiquetas de las filas
  const etiqueta = await caja(
    grupo.locator('[data-part=field-row-label]').first(),
  );
  const texto = await nota.evaluate((el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    return range.getBoundingClientRect().x;
  });
  expect(Math.abs(texto - etiqueta.x)).toBeLessThan(2);
});
