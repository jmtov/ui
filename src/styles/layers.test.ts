// Las capas solo ordenan bien si la primera hoja que carga el navegador declara
// el orden completo, y no se sabe cuál es: la declaran todas.
import { describe, expect, it } from 'bun:test';
import { Glob } from 'bun';

const ORDER =
  /@layer reset, ui;\s+@layer ui\.tokens, ui\.theme, ui\.components;/;
const src = new URL('..', import.meta.url).pathname;
const sheets = [...new Glob('**/*.css').scanSync(src)];

describe('capas CSS', () => {
  it('encuentra las hojas', () => {
    expect(sheets.length).toBeGreaterThan(20);
  });

  for (const sheet of sheets) {
    it(sheet, async () => {
      const css = await Bun.file(`${src}${sheet}`).text();
      const code = css.replace(/\/\*[\s\S]*?\*\//g, '').trim();
      expect(code.search(ORDER)).toBe(0);
      // fuera de la declaración del orden, todo va dentro de un bloque `ui.*`
      const rest = code.replace(ORDER, '').trim();
      expect(rest).toMatch(
        /^@layer ui\.(tokens|theme|components) \{[\s\S]*\}$/,
      );
    });
  }
});
