import { afterEach, describe, expect, test } from 'bun:test';
import { readMedia, watchMedia } from './useMediaQuery.utils';

type Listener = (event: { matches: boolean }) => void;

function fakeWindow(matches: boolean) {
  const listeners = new Set<Listener>();
  const calls: string[] = [];
  Object.assign(globalThis, {
    window: {
      matchMedia: (query: string) => {
        calls.push(query);
        return {
          matches,
          addEventListener: (_: string, fn: Listener) => listeners.add(fn),
          removeEventListener: (_: string, fn: Listener) =>
            listeners.delete(fn),
        };
      },
    },
  });
  return { listeners, calls };
}

afterEach(() => {
  Reflect.deleteProperty(globalThis, 'window');
});

describe('readMedia', () => {
  test('refleja matchMedia(query).matches', () => {
    const fake = fakeWindow(true);
    expect(readMedia('(max-width: 600px)')).toBe(true);
    expect(fake.calls).toEqual(['(max-width: 600px)']);
  });

  test('sin window o sin matchMedia es false', () => {
    expect(readMedia('(max-width: 600px)')).toBe(false);
    Object.assign(globalThis, { window: {} });
    expect(readMedia('(max-width: 600px)')).toBe(false);
  });
});

describe('watchMedia', () => {
  test('avisa de cada cambio y deja de escuchar al parar', () => {
    const fake = fakeWindow(false);
    const seen: boolean[] = [];
    const stop = watchMedia('(max-width: 600px)', (matches) =>
      seen.push(matches),
    );
    expect(fake.listeners.size).toBe(1);
    for (const listener of fake.listeners) listener({ matches: true });
    expect(seen).toEqual([true]);
    stop();
    expect(fake.listeners.size).toBe(0);
  });

  test('sin matchMedia no hace nada y parar es seguro', () => {
    expect(() => watchMedia('(max-width: 600px)', () => {})()).not.toThrow();
  });
});

describe('useMediaQuery en el cliente', () => {
  // Solid corre en modo servidor bajo `bun test`: el hook se ejecuta aparte,
  // con su build de cliente.
  test('valor inicial, cambio, limpieza y query reactiva', async () => {
    const proc = Bun.spawn(
      [
        process.execPath,
        '--conditions=browser',
        new URL('./useMediaQuery.fixture.ts', import.meta.url).pathname,
      ],
      { stdout: 'pipe', stderr: 'pipe' },
    );
    const [stdout, stderr] = await Promise.all([
      new Response(proc.stdout).text(),
      new Response(proc.stderr).text(),
    ]);
    expect(await proc.exited, stderr).toBe(0);
    expect(JSON.parse(stdout.trim().split('\n').pop() ?? '')).toEqual({
      initial: true,
      listening: 1,
      afterChange: false,
      afterBack: true,
      listeningAfterDispose: 0,
      reactiveFirst: true,
      reactiveSecond: false,
      oldListeners: 0,
      newListeners: 1,
      reactiveChanged: true,
      reactiveAfterDispose: 0,
    });
  });
});
