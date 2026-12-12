// Quién usa qué, leído del CSS: nada de esto se declara a mano.
import type { Section, VarName } from './theme.types';
import { render } from './values.utils';

const strip = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '');

const matches = (code: string, pattern: RegExp) =>
  new Set([...code.matchAll(pattern)].map((match) => match[1] as VarName));

/** Las variables que un CSS lee, sin las privadas (`--_x`). */
export const reads = (css: string): VarName[] =>
  [...matches(strip(css), /var\(\s*(--[\w-]+)/g)].filter(
    (name) => !name.startsWith('--_'),
  );

/** Las que ese mismo CSS se asigna. */
export const assigns = (css: string) =>
  matches(strip(css), /(?<![\w-])(--[\w-]+)\s*:/g);

export const globalNames = (sections: Section[]) =>
  new Set(sections.flatMap((s) => Object.keys(s.tokens) as VarName[]));

/**
 * Qué componentes usan cada variable global, directamente o por medio de otra que
 * sale de ella (`--control-ratio` la usa quien usa `--control-size-sm`).
 */
export function usersOf(
  sections: Section[],
  sheets: Record<string, string>,
): Map<VarName, string[]> {
  const parents = new Map<VarName, VarName[]>();
  for (const section of sections)
    for (const [name, token] of Object.entries(section.tokens))
      parents.set(name as VarName, reads(render(token.value)));

  const users = new Map<VarName, Set<string>>();
  for (const [component, css] of Object.entries(sheets)) {
    const pending = reads(css);
    const seen = new Set<VarName>();
    for (const name of pending) {
      if (seen.has(name)) continue;
      seen.add(name);
      pending.push(...(parents.get(name) ?? []));
      if (!parents.has(name)) continue;
      users.set(name, (users.get(name) ?? new Set()).add(component));
    }
  }
  return new Map([...users].map(([name, set]) => [name, [...set].sort()]));
}
