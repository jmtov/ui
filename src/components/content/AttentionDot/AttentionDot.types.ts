import type { JSX } from 'solid-js';

export interface AttentionDotProps {
  /** El botón al que acompaña el punto. */
  children: JSX.Element;
  /** Hay algo por ver detrás del botón. */
  show: boolean;
}
