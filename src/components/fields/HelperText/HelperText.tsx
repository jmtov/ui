// Texto que acompaña a un campo o a un grupo: la nota que lo explica o el error.
// Es un <span> porque también va dentro de un <label> o un <button>.
import AlertIcon from 'lucide-solid/icons/circle-exclamation-point';
import { Show, splitProps } from 'solid-js';
import styles from './HelperText.module.css';
import type { HelperTextProps } from './HelperText.types';

export default function HelperText(props: HelperTextProps) {
  const [local, rest] = splitProps(props, [
    'tone',
    'icon',
    'class',
    'children',
  ]);
  const tone = () => local.tone ?? 'muted';

  return (
    <span
      data-part="helper-text"
      data-tone={tone()}
      class={[styles.helper, local.class].filter(Boolean).join(' ')}
      {...rest}
    >
      <Show when={tone() === 'danger' && local.icon !== false}>
        <AlertIcon class={styles.icon} aria-hidden="true" />
      </Show>
      {local.children}
    </span>
  );
}
