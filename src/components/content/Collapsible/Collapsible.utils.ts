type BoxStyle = Pick<CSSStyleDeclaration, 'position' | 'overflowY' | 'display'>;

/**
 * Lo que se mueve cuando `element` cambia de alto: sus hermanos y los de cada
 * ancestro, hasta el que se desplaza (o el `<body>`). Lo fijo y lo pegado no
 * se cuenta; de un `display: contents` se toman los hijos.
 */
export function neighboursOf(
  element: Element,
  styleOf: (element: Element) => BoxStyle = getComputedStyle,
): Element[] {
  const found: Element[] = [];
  const add = (candidate: Element) => {
    const { position, display } = styleOf(candidate);
    if (position === 'fixed' || position === 'sticky') return;
    if (display === 'none') return;
    if (display === 'contents') {
      for (const child of Array.from(candidate.children)) add(child);
    } else found.push(candidate);
  };

  let node = element;
  let parent = node.parentElement;
  while (parent) {
    for (const sibling of Array.from(parent.children)) {
      if (sibling !== node) add(sibling);
    }
    const { overflowY } = styleOf(parent);
    const scrolls = overflowY === 'auto' || overflowY === 'scroll';
    if (scrolls || parent.tagName === 'BODY') break;
    node = parent;
    parent = node.parentElement;
  }
  return found;
}
