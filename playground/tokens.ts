// Los tokens que declara la lib y cuáles llega a usar, leídos de sus fuentes.
const sources = import.meta.glob<string>(
  ['../src/**/*.{css,ts,tsx}', '!../src/**/*.test.*'],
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
