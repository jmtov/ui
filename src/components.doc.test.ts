// Lo que se exporta y no está en COMPONENTES.md, alguien lo va a volver a hacer.
import { expect, test } from 'bun:test';

const read = (path: string) =>
  Bun.file(new URL(path, import.meta.url).pathname).text();

test('cada componente exportado está en COMPONENTES.md', async () => {
  const index = await read('./index.ts');
  const doc = await read('../COMPONENTES.md');
  const names = [...index.matchAll(/export \{ default as (\w+) \}/g)].map(
    (match) => match[1],
  );
  expect(names.length).toBeGreaterThan(40);
  expect(
    names.filter((name) => !new RegExp(`[\`<]${name}\\b`).test(doc)),
  ).toEqual([]);
});
