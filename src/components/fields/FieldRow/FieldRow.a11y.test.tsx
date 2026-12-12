// Qué anuncia un lector de pantalla: el nombre es la etiqueta; el error, aparte.
import { describe, expect, it } from 'bun:test';
import { renderToString } from 'solid-js/web';
import SegmentedRow from '../SegmentedRow/SegmentedRow';
import TextRow from '../TextRow/TextRow';

const attr = (html: string, tag: string, name: string) =>
  html.match(new RegExp(`<${tag}\\b[^>]*?\\s${name}="([^"]*)"`))?.[1];

const textOf = (html: string, id: string) =>
  html
    .split(`id="${id}"`)[1]
    ?.replace(/^[^>]*>/, '')
    .replace(/<!--.*?-->/g, '')
    .split('<')[0];

describe('FieldRow y su control', () => {
  it('el campo se llama como la etiqueta y el error lo describe', () => {
    const html = renderToString(() => (
      <TextRow label="Nombre" value="" onInput={() => {}} error="Falta" />
    ));
    const label = attr(html, 'input', 'aria-labelledby') ?? '';
    const description = attr(html, 'input', 'aria-describedby') ?? '';
    expect(textOf(html, label)).toBe('Nombre');
    expect(html.split(`id="${description}"`)[1]).toContain('Falta');
  });

  it('sin error ni nota no describe nada', () => {
    const html = renderToString(() => (
      <TextRow label="Nombre" value="" onInput={() => {}} />
    ));
    expect(attr(html, 'input', 'aria-describedby')).toBeUndefined();
  });

  it('en un grupo la descripción va en el fieldset', () => {
    const html = renderToString(() => (
      <SegmentedRow
        label="Tamaño"
        options={[{ id: 'a', name: 'A' }]}
        value="a"
        onChange={() => {}}
        hint="Elige uno"
      />
    ));
    const description = attr(html, 'fieldset', 'aria-describedby') ?? '';
    expect(html.split(`id="${description}"`)[1]).toContain('Elige uno');
  });
});
