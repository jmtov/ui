// Lee los `*.tokens.ts` de los componentes (para el generador y las pruebas).
import { Glob } from 'bun';
import type { ComponentTokens } from './theme.types';

export const SRC = new URL('..', import.meta.url).pathname;

export async function loadComponents() {
  const files = [...new Glob('**/*.tokens.ts').scanSync(SRC)].sort();
  return Promise.all(
    files.map(async (file) => ({
      file,
      own: (await import(`${SRC}${file}`)).default as ComponentTokens,
    })),
  );
}
