// Corre `useMediaQuery` con el build de cliente de Solid (en `bun test` Solid
// va en modo servidor y sus efectos no corren) y un `matchMedia` falso.
// Lo lanza `useMediaQuery.test.ts` con `--conditions=browser`; imprime JSON.
import { createRoot, createSignal } from 'solid-js';
import { useMediaQuery } from './useMediaQuery';

type Listener = (event: { matches: boolean }) => void;
const state = new Map<string, { matches: boolean; listeners: Set<Listener> }>();
const entry = (query: string) => {
  let found = state.get(query);
  if (!found) {
    found = { matches: false, listeners: new Set() };
    state.set(query, found);
  }
  return found;
};
const setMatches = (query: string, matches: boolean) => {
  const found = entry(query);
  found.matches = matches;
  for (const listener of [...found.listeners]) listener({ matches });
};
const listeners = (query: string) => entry(query).listeners.size;

Object.assign(globalThis, {
  window: {
    matchMedia: (query: string) => {
      const found = entry(query);
      return {
        get matches() {
          return found.matches;
        },
        addEventListener: (_: string, fn: Listener) => found.listeners.add(fn),
        removeEventListener: (_: string, fn: Listener) =>
          found.listeners.delete(fn),
      };
    },
  },
});

const NARROW = '(max-width: 600px)';
const WIDE = '(min-width: 900px)';
entry(NARROW).matches = true;

const out: Record<string, unknown> = {};

// Los efectos corren al terminar el root: se mide fuera de él.

// valor inicial real y cambios
let narrow = () => false;
const disposeFirst = createRoot((dispose) => {
  narrow = useMediaQuery(NARROW);
  out.initial = narrow();
  return dispose;
});
out.listening = listeners(NARROW);
setMatches(NARROW, false);
out.afterChange = narrow();
setMatches(NARROW, true);
out.afterBack = narrow();
disposeFirst();
out.listeningAfterDispose = listeners(NARROW);

// query reactiva
const [query, setQuery] = createSignal(NARROW);
entry(WIDE).matches = false;
let result = () => false;
const disposeSecond = createRoot((dispose) => {
  result = useMediaQuery(query);
  return dispose;
});
out.reactiveFirst = result();
setQuery(WIDE);
out.reactiveSecond = result();
out.oldListeners = listeners(NARROW);
out.newListeners = listeners(WIDE);
setMatches(WIDE, true);
out.reactiveChanged = result();
disposeSecond();
out.reactiveAfterDispose = listeners(WIDE);

console.log(JSON.stringify(out));
