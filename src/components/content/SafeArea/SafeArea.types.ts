import type { JSX } from 'solid-js';

export type SafeEdge = 'top' | 'right' | 'bottom' | 'left';

export interface SafeAreaProps {
  /** Los lados que respetan el área segura del teléfono. */
  edges: SafeEdge[];
  children?: JSX.Element;
  class?: string;
  /** El elemento, para quien necesite medirlo. */
  ref?: (element: HTMLDivElement) => void;
}
