// Compila el JSX de Solid en modo servidor para `bun test`, y deja los
// `.module.css` como un objeto cuyas claves son el nombre de la clase.
import { transformAsync } from '@babel/core';
import solid from 'babel-preset-solid';
import { plugin } from 'bun';

plugin({
  name: 'solid-ssr',
  setup(build) {
    build.onLoad({ filter: /\.(tsx|jsx)$/ }, async ({ path }) => {
      const result = await transformAsync(await Bun.file(path).text(), {
        filename: path,
        babelrc: false,
        configFile: false,
        presets: [
          [solid, { generate: 'ssr', hydratable: false }],
          [
            '@babel/preset-typescript',
            { isTSX: true, allExtensions: true, onlyRemoveTypeImports: false },
          ],
        ],
      });
      return { contents: result?.code ?? '', loader: 'js' };
    });
    build.onLoad({ filter: /\.module\.css$/ }, () => ({
      loader: 'object',
      exports: {
        default: new Proxy({}, { get: (_, name) => String(name) }),
      },
    }));
  },
});
