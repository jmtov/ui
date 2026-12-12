// El valor tal como está escrito (con sus var()), no el ya calculado: es el que
// dice de qué variable parte.

function collect(
  rules: CSSRuleList,
  name: string,
  root: Element,
  layered: boolean,
  found: { layered: string; plain: string },
) {
  for (const rule of rules) {
    if (rule instanceof CSSStyleRule) {
      const value = rule.style.getPropertyValue(name).trim();
      if (value && root.matches(rule.selectorText))
        found[layered ? 'layered' : 'plain'] = value;
    } else if (rule instanceof CSSMediaRule) {
      if (window.matchMedia(rule.conditionText).matches)
        collect(rule.cssRules, name, root, layered, found);
    } else if (rule instanceof CSSLayerBlockRule) {
      collect(rule.cssRules, name, root, true, found);
    }
  }
}

/** Lo puesto a mano gana; después el tema (sin capa) y al final la lib. */
export function specifiedValue(name: string): string {
  const root = document.documentElement;
  const inline = root.style.getPropertyValue(name).trim();
  if (inline) return inline;
  const found = { layered: '', plain: '' };
  for (const sheet of document.styleSheets)
    collect(sheet.cssRules, name, root, false, found);
  return found.plain || found.layered;
}
