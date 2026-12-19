// Las capas montan su contenido con el contexto de quien las abrió. Corre en el
// compilado de servidor (`renderToString`): no hay reactividad, pero sí owners,
// contexto y limpiezas, que es lo que se prueba.
import { afterAll, beforeAll, describe, expect, jest, test } from 'bun:test';
import {
  createContext,
  createRoot,
  getOwner,
  type JSX,
  onCleanup,
  useContext,
} from 'solid-js';
import { renderToString } from 'solid-js/web';
import OverlayHost from './OverlayHost';
import OverlayProvider from './OverlayProvider';
import { createOverlayStore } from './overlay.store';
import type { SheetLayerProps } from './overlay.types';
import { useOverlay } from './useOverlay';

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

// un contexto de la app, que vive debajo del OverlayProvider
const AppContext = createContext<string>();

let cleanups: string[] = [];

function ContextSheet(props: { label: string } & SheetLayerProps) {
  const value = useContext(AppContext) ?? 'sin contexto';
  onCleanup(() => cleanups.push(props.label));
  return <p>{`${props.label}:${value}`}</p>;
}

function Opener(props: { label: string }): JSX.Element {
  useOverlay().sheet(ContextSheet, { label: props.label });
  return null;
}

describe('contexto de quien abre la capa', () => {
  test('una hoja ve el provider que está debajo del OverlayProvider', () => {
    const html = renderToString(() => (
      <OverlayProvider>
        <AppContext.Provider value="app">
          <Opener label="hoja" />
        </AppContext.Provider>
      </OverlayProvider>
    ));
    expect(html).toContain('hoja:app');
  });

  test('una capa abierta fuera de un componente no rompe y usa el contexto del host', () => {
    const store = createOverlayStore();
    // sin owner: es el api global del store
    void store.sheet(ContextSheet, { label: 'global' });
    expect(store.layers()[0]?.owner).toBeUndefined();
    const html = renderToString(() => <OverlayHost layers={store.layers} />);
    expect(html).toContain('global:sin contexto');
  });

  test('forOwner(null) (llamada sin owner) no ata ninguno y no rompe', () => {
    const store = createOverlayStore();
    void store.forOwner(null).sheet(ContextSheet, { label: 'nulo' });
    expect(store.layers()[0]?.owner).toBeNull();
    expect(
      renderToString(() => <OverlayHost layers={store.layers} />),
    ).toContain('nulo:sin contexto');
  });

  test('sigue viendo el contexto si quien la abrió se desmontó antes', () => {
    const store = createOverlayStore();
    let disposeOpener = () => {};
    createRoot((dispose) => {
      disposeOpener = dispose;
      AppContext.Provider({
        value: 'app',
        get children() {
          void store.forOwner(getOwner()).sheet(ContextSheet, {
            label: 'tarde',
          });
          return null;
        },
      });
    });
    disposeOpener();
    const html = renderToString(() => <OverlayHost layers={store.layers} />);
    expect(html).toContain('tarde:app');
  });

  test('los cleanups de la hoja corren al descartar el host (no se filtran)', () => {
    cleanups = [];
    const store = createOverlayStore();
    createRoot((disposeAll) => {
      AppContext.Provider({
        value: 'app',
        get children() {
          void store.forOwner(getOwner()).sheet(ContextSheet, {
            label: 'limpia',
          });
          return null;
        },
      });
      createRoot((disposeHost) => {
        OverlayHost({ layers: store.layers });
        expect(cleanups).toEqual([]);
        disposeHost();
      });
      expect(cleanups).toEqual(['limpia']);
      disposeAll();
    });
    expect(cleanups).toEqual(['limpia']);
  });
});
