// Los tokens que declara la lib y cuáles llega a usar, leídos de sus fuentes.
const sources = import.meta.glob<string>(
  [
    '../src/**/*.{css,ts,tsx}',
    '!../src/**/*.test.*',
    // las declaraciones nombran variables sin usarlas
    '!../src/theme/**',
    '!../src/**/*.tokens.ts',
  ],
  { query: '?raw', import: 'default', eager: true },
);

const isTokens = (path: string) => path.includes('/styles/');
const tokenCss = Object.entries(sources)
  .filter(([path]) => isTokens(path))
  .map(([, code]) => code)
  .join('\n');
const libCode = Object.entries(sources)
  .filter(([path]) => !isTokens(path))
  .map(([, code]) => code)
  .join('\n');

/** nombre -> todo lo que se le asigna (para seguir los derivados) */
const declared = new Map<string, string>();
for (const [, name, value] of tokenCss.matchAll(/(--[\w-]+)\s*:([^;{}]+);/g))
  declared.set(name, `${declared.get(name) ?? ''} ${value}`);

const refs = (code: string) =>
  [...code.matchAll(/var\(\s*(--[\w-]+)/g)].map((match) => match[1]);

// usados: los que nombra un componente, y los que alimentan a esos
const used = new Set(refs(libCode));
// los que el JS lee por nombre (duraciones de salida)
for (const [, name] of libCode.matchAll(/['"](--[\w-]+)['"]/g)) used.add(name);
for (const name of used)
  for (const ref of refs(declared.get(name) ?? '')) used.add(ref);

export const TOKENS = [...declared.keys()].map((name) => ({
  name,
  used: used.has(name),
}));

// Variables de un componente: no están en `tokens.css`; son el `var(--x, …)` con
// valor por defecto que el tema puede fijar. Se omiten las privadas (`--_x`) y
// las que la lib se asigna a sí misma.
const assigned = new Set(
  [...libCode.matchAll(/(--[\w-]+)['"]?\s*:/g)].map((match) => match[1]),
);

/** El texto hasta el paréntesis que cierra el `var(`. */
function fallbackAt(code: string, start: number) {
  let depth = 0;
  for (let i = start; i < code.length; i++) {
    if (code[i] === '(') depth++;
    if (code[i] === ')' && depth-- === 0)
      return code.slice(start, i).replace(/\s+/g, ' ').trim();
  }
  return '';
}

const overrides = new Map<string, string>();
for (const match of libCode.matchAll(/var\(\s*(--[\w-]+)\s*,/g)) {
  const name = match[1];
  if (name.startsWith('--_') || declared.has(name) || assigned.has(name))
    continue;
  if (!overrides.has(name))
    overrides.set(name, fallbackAt(libCode, match.index + match[0].length));
}

export const COMPONENT_TOKENS = [...overrides]
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([name, fallback]) => ({ name, used: true, fallback }));
