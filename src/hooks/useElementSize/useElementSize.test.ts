import { afterEach, beforeEach, expect, test } from 'bun:test';
import { createRoot } from 'solid-js';
import { useElementSize } from './useElementSize';

type Callback = () => void;
let observers: {
  callback: Callback;
  disconnected: boolean;
  box?: ResizeObserverBoxOptions;
}[] = [];

class FakeObserver {
  entry: (typeof observers)[number] = {
    callback: () => {},
    disconnected: false,
  };
  constructor(callback: Callback) {
    this.entry.callback = callback;
    observers.push(this.entry);
  }
  observe(_element: Element, options?: ResizeObserverOptions) {
    this.entry.box = options?.box;
  }
  disconnect() {
    this.entry.disconnected = true;
  }
}

function fakeElement(width: number, height: number) {
  const box = { width, height };
  return {
    box,
    element: { getBoundingClientRect: () => box } as unknown as HTMLElement,
  };
}

beforeEach(() => {
  observers = [];
  Object.assign(globalThis, { ResizeObserver: FakeObserver });
});

afterEach(() => {
  Reflect.deleteProperty(globalThis, 'ResizeObserver');
});

test('sin elemento vale 0 × 0', () => {
  createRoot((dispose) => {
    expect(useElementSize().size()).toEqual({ width: 0, height: 0 });
    dispose();
  });
});

test('mide al recibir el elemento y sigue sus cambios', () => {
  createRoot((dispose) => {
    const el = useElementSize();
    const { box, element } = fakeElement(100, 40);
    el.ref(element);
    expect(el.size()).toEqual({ width: 100, height: 40 });
    box.height = 60;
    observers[0]?.callback();
    expect(el.size()).toEqual({ width: 100, height: 60 });
    dispose();
  });
});

// Con `content-box` (el valor por defecto) un cambio solo de padding no avisa.
test('observa la caja de borde, la misma que mide', () => {
  createRoot((dispose) => {
    useElementSize().ref(fakeElement(10, 10).element);
    expect(observers[0]?.box).toBe('border-box');
    dispose();
  });
});

test('soltar el elemento vuelve a 0 × 0 y desconecta', () => {
  createRoot((dispose) => {
    const el = useElementSize();
    el.ref(fakeElement(10, 10).element);
    el.ref(undefined);
    expect(el.size()).toEqual({ width: 0, height: 0 });
    expect(observers[0]?.disconnected).toBe(true);
    dispose();
  });
});

test('onCleanup desconecta el observador', () => {
  createRoot((dispose) => {
    const el = useElementSize();
    el.ref(fakeElement(10, 10).element);
    dispose();
  });
  expect(observers[0]?.disconnected).toBe(true);
});
