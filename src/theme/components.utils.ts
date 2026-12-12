import type { ComponentTokens, Section, Token, VarName } from './theme.types';

/** Lo que los componentes llevan a `:root`, como secciones. */
export const componentSections = (components: ComponentTokens[]): Section[] =>
  [...components]
    .sort((a, b) => a.component.localeCompare(b.component))
    .map(({ component, tokens }) => ({
      title: component,
      tokens: Object.fromEntries(
        Object.entries(tokens)
          .filter(([, token]) => token.value)
          .map(([name, token]) => [name, token as Token]),
      ) as Record<VarName, Token>,
    }))
    .filter(({ tokens }) => Object.keys(tokens).length > 0);
