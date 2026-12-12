// Button e IconButton en un navegador de verdad: atributos, envío de formularios,
// enlaces, foco, tamaños, tonos y tooltips. `bun run test:browser`
// (BROWSER_ENGINE=webkit para Safari).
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
  await page.goto(`${url}buttons.html`);
});

const boton = (name: string) => page.getByRole('button', { name, exact: true });
const texto = (id: string) => page.getByTestId(id).innerText();

const caja = async (loc: Locator) => {
  const box = await loc.boundingBox();
  if (!box) throw new Error('el elemento no tiene caja');
  return box;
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

test('Button pasa los atributos nativos y type button por defecto', async () => {
  const el = boton('Guardar');
  expect(await el.getAttribute('type')).toBe('button');
  expect(await el.getAttribute('name')).toBe('nombre');
  expect(await el.getAttribute('data-x')).toBe('1');
  expect(await el.getAttribute('title')).toBe('Guardar cambios');
  expect(await el.getAttribute('aria-describedby')).toBe('ayuda');
  await el.click();
  expect(await texto('clics')).toBe('1');
  // dentro de un formulario, el botón por defecto no lo envía
  await boton('Sin tipo').click();
  expect(await texto('tipo-enviado')).toBe('false');
});

test('Button type submit envía el formulario', async () => {
  await boton('Enviar').click();
  expect(await texto('enviado')).toBe('true');
});

test('Button pressed se anuncia con aria-pressed', async () => {
  expect(await boton('Activo').getAttribute('aria-pressed')).toBe('true');
  expect(await boton('Inactivo').getAttribute('aria-pressed')).toBe('false');
  expect(
    await page.getByRole('button', { name: 'Activo', pressed: true }).count(),
  ).toBe(1);
});

test('Button con href es un enlace y un clic normal llama onClick sin navegar', async () => {
  const enlace = page.getByRole('link', { name: 'Ir', exact: true });
  expect(await enlace.evaluate((el) => el.tagName)).toBe('A');
  expect(await enlace.getAttribute('href')).toBe('/destino-prueba.html');
  const antes = page.url();
  await enlace.click();
  // dejamos correr la navegación si la hubiera: la URL tiene que seguir igual
  await page.waitForTimeout(200);
  expect(await texto('enlace-clics')).toBe('1');
  expect(page.url()).toBe(antes);
});

test('Button con href y ctrl deja actuar al navegador', async () => {
  // un listener posterior a la app: lee si la app canceló el clic y después
  // lo cancela él, para que el navegador no navegue de verdad
  await page.evaluate(() => {
    document.addEventListener('click', (event) => {
      document.documentElement.dataset.prevenido = String(
        event.defaultPrevented,
      );
      event.preventDefault();
    });
  });
  // un clic con ctrl sintético: en macOS el ctrl+clic real no emite `click`
  await page
    .getByRole('link', { name: 'Ir con ctrl', exact: true })
    .evaluate((el) =>
      el.dispatchEvent(
        new MouseEvent('click', {
          bubbles: true,
          cancelable: true,
          button: 0,
          ctrlKey: true,
        }),
      ),
    );
  expect(
    await page.evaluate(() => document.documentElement.dataset.prevenido),
  ).toBe('false');
  expect(await texto('ctrl-clics')).toBe('0');
});

test('Button keepFocus no le quita el foco al campo', async () => {
  await page.locator('#campo').focus();
  await boton('Guardar campo').click();
  expect(await page.evaluate(() => document.activeElement?.id)).toBe('campo');
});

test('Button sm solo con ícono mide al menos 34 px de lado', async () => {
  await page.evaluate(() =>
    document.documentElement.style.setProperty('--text-scale', '1'),
  );
  const box = await caja(page.getByRole('button', { name: 'Buscar' }));
  expect(box.width).toBeGreaterThanOrEqual(34);
  expect(box.height).toBeGreaterThanOrEqual(34);
});

test('Button no recorta la sombra que le pone un tema', async () => {
  await page.addStyleTag({
    content: '[data-part=button] { box-shadow: 0 0 0 6px rgb(255, 0, 0) }',
  });
  const estilo = await boton('Con sombra').evaluate((el) => {
    const s = getComputedStyle(el);
    return {
      overflowX: s.overflowX,
      overflowY: s.overflowY,
      sombra: s.boxShadow,
    };
  });
  expect(estilo.overflowX).toBe('visible');
  expect(estilo.overflowY).toBe('visible');
  expect(estilo.sombra).toContain('rgb(255, 0, 0)');
});

test('Button llama también el onPointerEnter de la app', async () => {
  await page.getByRole('button', { name: 'Ayuda del campo' }).hover();
  // el tooltip (con retardo) y el handler de la app: los dos tienen que correr
  await page.waitForFunction(() =>
    document.querySelector('[role=tooltip]')?.matches(':popover-open'),
  );
  expect(await texto('entradas')).toBe('1');
});

test('IconButton por defecto es ghost y sm', async () => {
  const estilo = await boton('Ajustes').evaluate((el) => {
    const s = getComputedStyle(el);
    return {
      fondo: s.backgroundColor,
      ancho: s.width,
      alto: s.height,
    };
  });
  expect(estilo.fondo).toBe('rgba(0, 0, 0, 0)');
  expect(estilo.ancho).toBe('40px');
  expect(estilo.alto).toBe('40px');
});

test('IconButton pressed se anuncia con aria-pressed', async () => {
  expect(await boton('Vista').getAttribute('aria-pressed')).toBe('true');
  expect(await boton('Ajustes').getAttribute('aria-pressed')).toBe(null);
});

test('cada tono pinta el borde con su color', async () => {
  const tonos = [
    ['accent', 'Acento'],
    ['success', 'Éxito'],
    ['warning', 'Aviso'],
    ['danger', 'Peligro'],
  ] as const;
  for (const [tono, nombre] of tonos) {
    const esperado = await colorDeVariable(`--${tono}`);
    // que la variable resuelva a un color: si no, la comparación no prueba nada
    expect(esperado).toMatch(/^rgb/);
    const borde = await boton(nombre).evaluate(
      (el) => getComputedStyle(el).borderTopColor,
    );
    expect(borde).toBe(esperado);
  }
});
