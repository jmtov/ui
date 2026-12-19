// Collapsible, PageTabs, TabContent, variantes de Sheet, fila que se desplaza,
// alturas de control y desmontaje de capas. `bun run test:browser`.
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
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(`${url}layout.html`);
});

const box = async (loc: Locator) => {
  const b = await loc.boundingBox();
  if (!b) throw new Error('el elemento no tiene caja');
  return b;
};
const button = (name: string) =>
  page.getByRole('button', { name, exact: true });
const wait = (ms: number) => page.waitForTimeout(ms);
const overflow = () =>
  page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('la página no desborda a lo ancho', async () => {
  expect(await overflow()).toBeLessThanOrEqual(0);
});

test('Collapsible plegada: nota a la vista, contenido inerte y sin alto', async () => {
  const toggle = page.getByRole('button', { name: /^Sola/ });
  const section = page.locator('#plegable [data-part=collapsible]').first();
  expect(await toggle.getAttribute('aria-expanded')).toBe('false');
  expect(await toggle.innerText()).toContain('(3)');
  const id = await toggle.getAttribute('aria-controls');
  const body = page.locator(`[id="${id}"]`);
  expect(await body.evaluate((el) => (el as HTMLElement).inert)).toBe(true);
  const closed = (await box(section)).height;
  await toggle.click();
  await wait(500);
  expect(await toggle.getAttribute('aria-expanded')).toBe('true');
  expect(await toggle.innerText()).not.toContain('(3)');
  expect(await body.evaluate((el) => (el as HTMLElement).inert)).toBe(false);
  expect((await box(section)).height).toBeGreaterThan(closed + 10);
});

test('Collapsible controlada obedece a la app y le avisa', async () => {
  const toggle = page.getByRole('button', { name: 'Controlada' });
  expect(await toggle.evaluate((el) => el.parentElement?.tagName)).toBe('H3');
  expect(await toggle.getAttribute('aria-expanded')).toBe('false');
  await button('Abrir desde fuera').click();
  expect(await toggle.getAttribute('aria-expanded')).toBe('true');
  await toggle.click();
  expect(await page.getByTestId('abierta').innerText()).toBe('false');
});

const tab = (name: string | RegExp) =>
  page.locator('#pestanas').getByRole('tab', { name });
const selected = () =>
  page.locator('#pestanas [role=tab][aria-selected=true]').innerText();

test('PageTabs: clic y teclado mueven la selección y el foco', async () => {
  await tab(/^Dos/).click();
  expect(await selected()).toContain('Dos');
  await page.keyboard.press('ArrowRight');
  expect(await selected()).toContain('Tres');
  await page.keyboard.press('ArrowRight');
  expect(await selected()).toContain('Tres');
  await page.keyboard.press('Home');
  expect(await selected()).toContain('Uno');
  await page.keyboard.press('End');
  expect(await selected()).toContain('Tres');
  expect(await page.evaluate(() => document.activeElement?.textContent)).toBe(
    'Tres',
  );
  expect(await tab('Tres').getAttribute('tabindex')).toBe('0');
  expect(await tab('Uno').getAttribute('tabindex')).toBe('-1');
});

test('PageTabs: la caja queda bajo la pestaña activa', async () => {
  await tab('Tres').click();
  await wait(600);
  const indicator = await box(
    page.locator('#pestanas [data-part=page-tabs-indicator]'),
  );
  const active = await box(tab('Tres'));
  expect(Math.abs(indicator.x - active.x)).toBeLessThan(2);
  expect(Math.abs(indicator.width - active.width)).toBeLessThan(2);
});

test('PageTabs con muchas pestañas se desplaza sin ensanchar la página', async () => {
  const list = page.locator('#muchas [role=tablist]');
  const sizes = await list.evaluate((el) => [el.scrollWidth, el.clientWidth]);
  expect(sizes[0]).toBeGreaterThan(sizes[1]);
  expect((await box(list)).width).toBeLessThanOrEqual(390);
});

test('TabContent: sale la anterior y después entra la nueva', async () => {
  const content = page.locator('[data-part=tab-content]');
  await tab('Tres').click();
  expect(await content.getAttribute('data-phase')).toBe('leaving');
  expect(await content.getAttribute('data-dir')).toBe('forward');
  expect(await page.getByTestId('contenido').innerText()).toBe('Contenido uno');
  await wait(600);
  expect(await content.getAttribute('data-phase')).toBe('idle');
  expect(await page.getByTestId('contenido').innerText()).toBe(
    'Contenido tres',
  );
  await tab('Uno').click();
  expect(await content.getAttribute('data-dir')).toBe('back');
});

test('TabContent con «reducir movimiento» cambia al instante', async () => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await tab('Tres').click();
  expect(await page.getByTestId('contenido').innerText()).toBe(
    'Contenido tres',
  );
});

test('fila con bleed: el control llega al borde y se desplaza', async () => {
  const row = page.locator('#sangrada [data-part=field-row]');
  const scroller = row.locator('[data-part=segmented-options]');
  const sizes = await scroller.evaluate((el) => [
    el.scrollWidth,
    el.clientWidth,
  ]);
  expect(sizes[0]).toBeGreaterThan(sizes[1]);
  const r = await box(row);
  const c = await box(scroller);
  expect(Math.abs(r.x + r.width - (c.x + c.width))).toBeLessThan(1);
  expect(await overflow()).toBeLessThanOrEqual(0);
});

/** Lo que mide hoy una variable de alto. */
const measure = (name: string) =>
  page.evaluate((n) => {
    const probe = document.body.appendChild(document.createElement('div'));
    probe.style.height = `var(${n})`;
    const h = probe.getBoundingClientRect().height;
    probe.remove();
    return h;
  }, name);

test('cada tamaño de control mide su --control-size-*', async () => {
  for (const scale of ['1rem', '1.25rem']) {
    await page.evaluate(
      (s) => document.documentElement.style.setProperty('--font-size-base', s),
      scale,
    );
    for (const size of ['sm', 'md', 'lg']) {
      const expected = await measure(`--control-size-${size}`);
      const group = page.locator(`#alturas [data-size=${size}]`);
      const heights = await group
        .locator('button[data-part], button:not([data-part]), input')
        .evaluateAll((els) =>
          els
            .filter((el) => (el as HTMLElement).offsetHeight > 0)
            .map((el) => {
              const target =
                el.tagName === 'INPUT'
                  ? (el.closest('[data-part=search-input]') ?? el)
                  : el;
              return [
                target.textContent || target.getAttribute('aria-label') || '',
                target.getBoundingClientRect().height,
              ] as const;
            }),
        );
      expect(heights.length).toBeGreaterThanOrEqual(3);
      for (const [name, height] of heights.slice(0, 3))
        expect([size, name, Math.round(height)]).toEqual([
          size,
          name,
          Math.round(expected),
        ]);
    }
  }
});

test('Sheet abajo y modal no trae botón de cerrar', async () => {
  await button('Hoja abajo').click();
  await wait(600);
  expect(await button('Cerrar').count()).toBe(0);
});

test('Sheet al costado: pegada a la derecha y con botón que cierra', async () => {
  await button('Hoja al costado').click();
  await wait(600);
  const dialog = page.locator('dialog[open]');
  const d = await box(dialog);
  expect(await dialog.getAttribute('data-side')).toBe('right');
  expect(Math.abs(d.x + d.width - 390)).toBeLessThan(1);
  await button('Cerrar').click();
  await wait(600);
  expect(await page.locator('dialog[open]').count()).toBe(0);
});

test('Sheet a la izquierda: pegada al borde izquierdo y con botón que cierra', async () => {
  await button('Hoja a la izquierda').click();
  await wait(600);
  const dialog = page.locator('dialog[open]');
  const d = await box(dialog);
  expect(await dialog.getAttribute('data-side')).toBe('left');
  expect(Math.abs(d.x)).toBeLessThan(1);
  await button('Cerrar').click();
  await wait(600);
  expect(await page.locator('dialog[open]').count()).toBe(0);
});

test('Sheet con closeButton={false} no lo muestra ni al costado', async () => {
  await button('Hoja sin botón').click();
  await wait(600);
  expect(await button('Cerrar').count()).toBe(0);
});

test('Sheet sin velo: la página responde y se cierra con Esc o el botón', async () => {
  await button('Hoja libre').click();
  await wait(600);
  // la hoja libre tapa la mitad de abajo: la página se desplaza y sigue viva
  await page
    .getByRole('button', { name: /Contar/ })
    .evaluate((el) => el.scrollIntoView({ block: 'start' }));
  await page.getByRole('button', { name: /Contar/ }).click({ timeout: 500 });
  expect(await page.getByRole('button', { name: /Contar/ }).innerText()).toBe(
    'Contar: 1',
  );
  expect(await page.locator('dialog[open]').count()).toBe(1);
  await page.getByLabel('Campo libre').focus();
  await page.keyboard.press('Escape');
  await wait(600);
  expect(await page.locator('dialog[open]').count()).toBe(0);
  await button('Hoja libre').click();
  await wait(600);
  await button('Cerrar').click();
  await wait(600);
  expect(await page.locator('dialog[open]').count()).toBe(0);
});

/** ms desde `act` hasta que `selector` (o el texto) deja de estar en el DOM. */
async function unmountMs(
  gone: { selector?: string; text?: string },
  act: () => Promise<unknown>,
) {
  await page.evaluate((g) => {
    const present = () =>
      g.selector
        ? !!document.querySelector(g.selector)
        : document.body.innerText.includes(g.text as string) ||
          document.body.textContent?.includes(g.text as string);
    const w = window as unknown as { gone: Promise<number> };
    w.gone = new Promise((resolve) => {
      let start = 0;
      // el reloj arranca con el gesto, no con esta llamada
      const begin = () => {
        start ||= performance.now();
      };
      addEventListener('click', begin, { capture: true });
      addEventListener('keydown', begin, { capture: true });
      const tick = () => {
        if (start && !present()) resolve(performance.now() - start);
        else requestAnimationFrame(tick);
      };
      tick();
    });
  }, gone);
  await act();
  return page.evaluate(
    () => (window as unknown as { gone: Promise<number> }).gone,
  );
}

const openLayer = async () => {
  await button('Abrir capa').click();
  await wait(600);
};
const openSnackbar = async () => {
  await button('Avisar').click();
  await wait(800);
};
const openMenu = async () => {
  await button('Menú').click();
  await wait(600);
};
const layers = {
  hoja: {
    open: openLayer,
    gone: { selector: 'dialog[aria-label=Capa]' },
    close: () => button('Cerrar la capa').click(),
    // 250ms × 1.6 × 0.5 + 40
    ms: 240,
  },
  aviso: {
    open: openSnackbar,
    gone: { text: 'Aviso de prueba' },
    // el aviso flota encima del botón: el clic se despacha sin puntero
    close: () => button('Quitar aviso').dispatchEvent('click'),
    // 250ms × 1.2 + 40
    ms: 340,
  },
  menú: {
    open: openMenu,
    gone: { selector: '[data-part=menu]' },
    close: () => page.keyboard.press('Escape'),
    // --menu-duration (350ms) + 40
    ms: 390,
  },
};

for (const [name, layer] of Object.entries(layers)) {
  test(`${name}: se desmonta cuando termina su salida`, async () => {
    await layer.open();
    const ms = await unmountMs(layer.gone, layer.close);
    expect(ms).toBeGreaterThan(layer.ms - 30);
    expect(ms).toBeLessThan(layer.ms + 250);
  });

  test(`${name}: con «reducir movimiento» se desmonta al instante`, async () => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await layer.open();
    expect(await unmountMs(layer.gone, layer.close)).toBeLessThan(120);
  });
}

test('el desmontaje sigue a --duration-slow (la variable es un calc)', async () => {
  await page.evaluate(() =>
    document.documentElement.style.setProperty('--duration-slow', '1000ms'),
  );
  await openLayer();
  await wait(1200);
  // 1000 × 1.6 × 0.5 + 40
  const ms = await unmountMs(layers.hoja.gone, layers.hoja.close);
  expect(ms).toBeGreaterThan(810);
  expect(ms).toBeLessThan(1100);
});
