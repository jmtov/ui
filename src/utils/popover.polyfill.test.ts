// Necesita un DOM: se monta uno de happy-dom y se retira al terminar, porque
// `ssr.test.tsx` exige que no haya `document` en el proceso.
import { afterAll, beforeAll, describe, expect, it } from 'bun:test';
import { GlobalRegistrator } from '@happy-dom/global-registrator';

type Polyfill = typeof import('./popover.polyfill');
type Menu = HTMLElement & { showPopover(): void; hidePopover(): void };

const wait = (ms = 5) => new Promise((resolve) => setTimeout(resolve, ms));

let polyfill: Polyfill;

function addMenu() {
  const trigger = document.createElement('button');
  const menu = document.createElement('div') as Menu;
  menu.setAttribute('popover', '');
  document.body.append(trigger, menu);
  return { trigger, menu };
}

beforeAll(async () => {
  GlobalRegistrator.register();
  // El DOM de pruebas puede traer popover: se prueba el polyfill como en Safari 15.
  Reflect.deleteProperty(HTMLElement.prototype, 'popover');
  polyfill = await import('./popover.polyfill');
  polyfill.installPopoverPolyfill();
});

afterAll(async () => {
  await GlobalRegistrator.unregister();
});

describe('installPopoverPolyfill', () => {
  it('showPopover y hidePopover abren y cierran, y avisan con toggle', () => {
    const { menu } = addMenu();
    const states: string[] = [];
    menu.addEventListener('toggle', (event) =>
      states.push((event as Event & { newState: string }).newState),
    );
    menu.showPopover();
    expect(polyfill.isPopoverOpen(menu)).toBe(true);
    menu.hidePopover();
    expect(polyfill.isPopoverOpen(menu)).toBe(false);
    expect(states).toEqual(['open', 'closed']);
  });

  it('un clic fuera cierra el menú; uno dentro, no', async () => {
    const { menu } = addMenu();
    const inside = document.createElement('button');
    menu.append(inside);
    menu.showPopover();
    inside.click();
    await wait();
    expect(polyfill.isPopoverOpen(menu)).toBe(true);
    document.body.click();
    await wait();
    expect(polyfill.isPopoverOpen(menu)).toBe(false);
  });

  it('el botón de un menú abierto lo cierra y no lo reabre solo', async () => {
    const { trigger, menu } = addMenu();
    // Como un botón que abre o cierra su menú según el estado.
    trigger.addEventListener('click', () => {
      if (polyfill.isPopoverOpen(menu)) menu.hidePopover();
      else menu.showPopover();
    });
    trigger.click();
    await wait();
    expect(polyfill.isPopoverOpen(menu)).toBe(true);
    trigger.click();
    await wait();
    expect(polyfill.isPopoverOpen(menu)).toBe(false);
  });

  it('abrir un menú con popovertarget cierra los demás', () => {
    const first = addMenu();
    const second = addMenu();
    second.menu.id = 'second-menu';
    second.trigger.setAttribute('popovertarget', 'second-menu');
    first.menu.showPopover();
    second.trigger.click();
    expect(polyfill.isPopoverOpen(second.menu)).toBe(true);
    expect(polyfill.isPopoverOpen(first.menu)).toBe(false);
  });

  it('Esc cierra los menús abiertos', () => {
    const { menu } = addMenu();
    menu.showPopover();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(polyfill.isPopoverOpen(menu)).toBe(false);
  });

  it('instalarlo otra vez no duplica nada', () => {
    const styles = document.querySelectorAll('style').length;
    polyfill.installPopoverPolyfill();
    expect(document.querySelectorAll('style').length).toBe(styles);
  });
});

describe('sin DOM', () => {
  it('no hace nada si no hay document', async () => {
    await GlobalRegistrator.unregister();
    expect(() => polyfill.installPopoverPolyfill()).not.toThrow();
    GlobalRegistrator.register();
  });
});
