import { expect, test } from 'bun:test';
import { neighboursOf } from './Collapsible.utils';

type Node = {
  name: string;
  tagName: string;
  children: Node[];
  parentElement: Node | null;
  style: { position: string; overflowY: string; display: string };
};

function node(
  name: string,
  children: Node[] = [],
  style: Partial<Node['style']> = {},
): Node {
  const self: Node = {
    name,
    tagName: name.toUpperCase(),
    children,
    parentElement: null,
    style: {
      position: 'static',
      overflowY: 'visible',
      display: 'block',
      ...style,
    },
  };
  for (const child of children) child.parentElement = self;
  return self;
}

const names = (start: Node) =>
  neighboursOf(
    start as unknown as Element,
    (element) => (element as unknown as Node).style,
  ).map((element) => (element as unknown as Node).name);

test('toma los hermanos de cada nivel hasta el que se desplaza', () => {
  const body = node('content');
  const list = node('list', [node('head'), body, node('next')]);
  const scroller = node('scroller', [list, node('after')], {
    overflowY: 'auto',
  });
  node('dialog', [node('handle'), scroller]);
  expect(names(body)).toEqual(['head', 'next', 'after']);
});

test('salta lo fijo, lo pegado y lo oculto; de contents toma los hijos', () => {
  const body = node('content');
  node('body', [
    body,
    node('fixed', [], { position: 'fixed' }),
    node('sticky', [], { position: 'sticky' }),
    node('hidden', [], { display: 'none' }),
    node('wrapper', [node('inner')], { display: 'contents' }),
  ]);
  expect(names(body)).toEqual(['inner']);
});
