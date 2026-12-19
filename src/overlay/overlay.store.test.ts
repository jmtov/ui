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
  config?: Parameters<typeof createOverlayStore>[0],
) {
  createRoot((dispose) => {
    run(createOverlayStore(config));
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

describe('snackbar con key', () => {
  test('la misma key no apila: actualiza y devuelve el mismo handle', () => {
    withStore((store) => {
      const first = store.snackbar({ message: 'A', key: 'k' });
      const second = store.snackbar({ message: 'B', tone: 'danger', key: 'k' });
      expect(second).toBe(first);
      expect(store.layers()).toHaveLength(1);
      expect(store.layers()[0]?.kind).toBe('snackbar');
      const [layer] = store.layers();
      const options = layer?.kind === 'snackbar' ? layer.options() : undefined;
      expect(options?.message).toBe('B');
      expect(options?.tone).toBe('danger');
    });
  });

  test('repetir la key reinicia el timer', () => {
    withStore((store) => {
      store.snackbar({ message: 'A', key: 'k', durationMs: 1000 });
      const [layer] = store.layers();
      jest.advanceTimersByTime(800);
      store.snackbar({ message: 'A', key: 'k', durationMs: 1000 });
      jest.advanceTimersByTime(800);
      expect(layer?.open()).toBe(true);
      jest.advanceTimersByTime(200);
      expect(layer?.open()).toBe(false);
    });
  });

  test('el handle devuelto sigue valiendo tras la renovación', () => {
    withStore((store) => {
      const handle = store.snackbar({ message: 'A', key: 'k' });
      store.snackbar({ message: 'B', key: 'k' });
      handle.close();
      jest.advanceTimersByTime(EXIT_MS);
      expect(store.layers()).toHaveLength(0);
    });
  });

  test('otra key, o sin key, apila', () => {
    withStore((store) => {
      store.snackbar({ message: 'A', key: 'a' });
      store.snackbar({ message: 'B', key: 'b' });
      store.snackbar({ message: 'C' });
      store.snackbar({ message: 'C' });
      expect(store.layers()).toHaveLength(4);
    });
  });

  test('no reutiliza uno que está saliendo', () => {
    withStore((store) => {
      const first = store.snackbar({ message: 'A', key: 'k' });
      first.close();
      const second = store.snackbar({ message: 'A', key: 'k' });
      expect(second).not.toBe(first);
      expect(store.layers()).toHaveLength(2);
      jest.advanceTimersByTime(EXIT_MS);
      expect(store.layers()).toHaveLength(1);
    });
  });

  test('tras salir del todo, la misma key abre uno nuevo', () => {
    withStore((store) => {
      store.snackbar({ message: 'A', key: 'k', durationMs: 100 });
      jest.advanceTimersByTime(100 + EXIT_MS);
      expect(store.layers()).toHaveLength(0);
      store.snackbar({ message: 'A', key: 'k' });
      expect(store.layers()).toHaveLength(1);
    });
  });
});

describe('snackbar con tope', () => {
  const config = { maxSnackbars: () => 2 };

  test('con el cupo lleno, sale el abierto más viejo y llama su onClose', () => {
    withStore((store) => {
      const closed: string[] = [];
      for (const name of ['a', 'b', 'c']) {
        store.snackbar({ message: name, onClose: () => closed.push(name) });
      }
      const open = store.layers().filter((layer) => layer.open());
      expect(open).toHaveLength(2);
      expect(closed).toEqual(['a']);
      // sale con su animación, no de golpe
      expect(store.layers()).toHaveLength(3);
      jest.advanceTimersByTime(EXIT_MS);
      expect(store.layers()).toHaveLength(2);
    }, config);
  });

  test('uno que ya está saliendo no ocupa cupo', () => {
    withStore((store) => {
      const closed: string[] = [];
      const a = store.snackbar({
        message: 'a',
        onClose: () => closed.push('a'),
      });
      store.snackbar({ message: 'b', onClose: () => closed.push('b') });
      a.close();
      store.snackbar({ message: 'c' });
      expect(closed).toEqual(['a']);
    }, config);
  });

  test('el reutilizado por key no cuenta como nuevo', () => {
    withStore((store) => {
      const closed: string[] = [];
      store.snackbar({ message: 'a', onClose: () => closed.push('a') });
      store.snackbar({ message: 'b', key: 'k' });
      store.snackbar({ message: 'b', key: 'k' });
      expect(closed).toEqual([]);
      expect(store.layers().filter((layer) => layer.open())).toHaveLength(2);
    }, config);
  });

  test('sin maxSnackbars no hay tope', () => {
    withStore((store) => {
      for (let i = 0; i < 10; i++) store.snackbar({ message: String(i) });
      expect(store.layers().filter((layer) => layer.open())).toHaveLength(10);
    });
  });
});

describe('snackbar onClose', () => {
  function track() {
    const calls: string[] = [];
    return {
      calls,
      options: {
        message: 'A',
        onClose: () => calls.push('close'),
        onDismiss: () => calls.push('dismiss'),
      },
    };
  }

  test('durationMs: una vez, al empezar la salida', () => {
    withStore((store) => {
      const { calls, options } = track();
      store.snackbar({ ...options, durationMs: 500 });
      jest.advanceTimersByTime(499);
      expect(calls).toEqual([]);
      jest.advanceTimersByTime(1);
      expect(calls).toEqual(['close']);
      jest.advanceTimersByTime(EXIT_MS + 5000);
      expect(calls).toEqual(['close']);
    });
  });

  test('handle.close(): una vez, aunque se repita', () => {
    withStore((store) => {
      const { calls, options } = track();
      const handle = store.snackbar({ ...options, durationMs: 500 });
      handle.close();
      handle.close();
      jest.advanceTimersByTime(EXIT_MS + 5000);
      expect(calls).toEqual(['close']);
    });
  });

  test('cancel de la capa (la «X», onClick, el tope): una vez', () => {
    withStore((store) => {
      const { calls, options } = track();
      store.snackbar(options);
      const [layer] = store.layers();
      layer?.cancel();
      layer?.cancel();
      expect(calls).toEqual(['close']);
    });
  });

  test('un onClose que llama a handle.close() no se repite', () => {
    withStore((store) => {
      let count = 0;
      const handle: { current?: ReturnType<typeof store.snackbar> } = {};
      handle.current = store.snackbar({
        message: 'A',
        onClose: () => {
          count++;
          handle.current?.close();
        },
      });
      handle.current.close();
      expect(count).toBe(1);
    });
  });

  test('usa el onClose de la última actualización', () => {
    withStore((store) => {
      const calls: string[] = [];
      const handle = store.snackbar({
        message: 'A',
        key: 'k',
        onClose: () => calls.push('viejo'),
      });
      store.snackbar({
        message: 'A',
        key: 'k',
        onClose: () => calls.push('nuevo'),
      });
      handle.close();
      expect(calls).toEqual(['nuevo']);
    });
  });

  test('update() tras cerrar no hace nada: ni revive ni vuelve a llamar', () => {
    withStore((store) => {
      const { calls, options } = track();
      const handle = store.snackbar(options);
      handle.close();
      handle.update({
        message: 'B',
        durationMs: 100,
        onClose: () => calls.push('otro'),
      });
      jest.advanceTimersByTime(EXIT_MS + 1000);
      expect(calls).toEqual(['close']);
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
