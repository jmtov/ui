import type { Section, Value } from './theme.types';
import { render } from './values.utils';

const HEADER = `/* GENERADO desde src/theme/tokens.ts con \`bun run tokens\`: no se edita a mano.
   Orden de capas, repetido en cada hoja de la lib para que no dependa de qué se
   importa primero. El CSS de la app que va sin capa le gana a la lib sin pelear
   especificidad; sus resets de elementos van en \`@layer reset\`. */
@layer reset, ui;
@layer ui.tokens, ui.theme, ui.components;
`;

const declaration = (name: string, value: Value) =>
  `${name}: ${render(value)};`;

/** El `tokens.css` de esas secciones. */
export function toCss(sections: Section[]): string {
  const root: string[] = [];
  const reduced: string[] = [];
  for (const section of sections) {
    const lines: string[] = [];
    for (const [name, token] of Object.entries(section.tokens)) {
      if (token.value.kind === 'palette') continue;
      if (token.use) lines.push(`/* ${token.use} */`);
      lines.push(declaration(name, token.value));
      if (token.reduced) reduced.push(declaration(name, token.reduced));
    }
    if (lines.length === 0) continue;
    const note = section.note ? ` ${section.note}` : '';
    root.push(`/* ${section.title}.${note} */`, ...lines);
  }
  return `${HEADER}
@layer ui.tokens {
  :root {
${root.join('\n')}
  }

  @media (prefers-reduced-motion: reduce) {
    :root {
${reduced.join('\n')}
    }
  }
}
`;
}
