import type { DocumentSample } from './example.constants';

/** Los que coinciden por título o descripción, sin importar mayúsculas. */
export function matching(documents: DocumentSample[], query: string) {
  const text = query.trim().toLowerCase();
  if (!text) return documents;
  return documents.filter((d) =>
    `${d.title} ${d.description ?? ''}`.toLowerCase().includes(text),
  );
}
