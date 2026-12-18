import { afterAll, beforeAll, describe, expect, jest, test } from 'bun:test';
import { createRoot } from 'solid-js';
import { createOverlayStore } from './overlay.store';

// El store lee las duraciones del CSS (`document`); `ssr.test.tsx` exige que no
// haya DOM, así que aquí se finge uno mínimo (sin variables: valen las de
// respaldo) y se retira al terminar.
const globals = globalThis as Record<string, unknown>;

beforeAll(() => {
  globals.document = { documentElement: {} };
  globals.getComputedStyle = () => ({ getPropertyValue: () => '' });
  jest.useFakeTimers();
});

afterAll(() => {
  jest.useRealTimers();
  delete globals.document;
  delete globals.getComputedStyle;
});

// salida del snackbar con los valores de respaldo (300ms + 40ms de margen)
const EXIT_MS = 340;

function withStore(
  run: (store: ReturnType<typeof createOverlayStore>) => void,
) {
  createRoot((dispose) => {
    run(createOverlayStore());
    dispose();
  });
}

describe('snackbar', () => {
  test('sin durationMs se queda hasta cerrarse', () => {
    withStore((store) => {
      const handle = store.snackbar({ message: 'Hola' });
      jest.advanceTimersByTime(60_000);
      expect(store.layers()).toHaveLength(1);
      handle.close();
      jest.advanceTimersByTime(EXIT_MS);
      expect(store.layers()).toHaveLength(0);
    });
  });

  test('con durationMs se cierra solo, tras su animación de salida', () => {
    withStore((store) => {
      store.snackbar({ message: 'Hola', durationMs: 1000 });
      const [layer] = store.layers();
      jest.advanceTimersByTime(999);
      expect(layer?.open()).toBe(true);
      jest.advanceTimersByTime(1);
      expect(layer?.open()).toBe(false);
      expect(store.layers()).toHaveLength(1);
      jest.advanceTimersByTime(EXIT_MS);
      expect(store.layers()).toHaveLength(0);
    });
  });

  test('cerrarlo antes limpia el timer', () => {
    withStore((store) => {
      const handle = store.snackbar({ message: 'Hola', durationMs: 1000 });
      handle.close();
      jest.advanceTimersByTime(EXIT_MS);
      expect(store.layers()).toHaveLength(0);
      // el timer no vuelve a cerrar nada (ni lanza)
      jest.advanceTimersByTime(5000);
      expect(store.layers()).toHaveLength(0);
    });
  });

  test('update de otra cosa no reinicia el timer', () => {
    withStore((store) => {
      const handle = store.snackbar({ message: 'Hola', durationMs: 1000 });
      const [layer] = store.layers();
      jest.advanceTimersByTime(600);
      handle.update({ message: 'Otro' });
      jest.advanceTimersByTime(400);
      expect(layer?.open()).toBe(false);
    });
  });

  test('update de durationMs lo arranca, lo reinicia o lo quita', () => {
    withStore((store) => {
      const handle = store.snackbar({ message: 'Hola' });
      const [layer] = store.layers();
      handle.update({ durationMs: 500 });
      jest.advanceTimersByTime(500);
      expect(layer?.open()).toBe(false);
    });
    withStore((store) => {
      const handle = store.snackbar({ message: 'Hola', durationMs: 500 });
      const [layer] = store.layers();
      handle.update({ durationMs: undefined });
      jest.advanceTimersByTime(5000);
      expect(layer?.open()).toBe(true);
    });
  });

  test('update tras cerrarse no lo revive ni deja timers', () => {
    withStore((store) => {
      const handle = store.snackbar({ message: 'Hola' });
      handle.close();
      handle.update({ durationMs: 100 });
      jest.advanceTimersByTime(EXIT_MS);
      expect(store.layers()).toHaveLength(0);
    });
  });
});

describe('isOpen', () => {
  test('no cuenta los snackbar', () => {
    withStore((store) => {
      expect(store.isOpen()).toBe(false);
      store.snackbar({ message: 'Hola' });
      expect(store.isOpen()).toBe(false);
    });
  });

  test('cuenta sheets y menús abiertos, y deja de contarlos al cerrar', () => {
    withStore((store) => {
      void store.sheet(() => null, {});
      expect(store.isOpen()).toBe(true);
      const [layer] = store.layers();
      layer?.cancel();
      expect(store.isOpen()).toBe(false);
    });
  });
});
