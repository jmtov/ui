// Campo de búsqueda con lupa y botón para limpiar. Tonto.

import Search from 'lucide-solid/icons/search';
import X from 'lucide-solid/icons/x';
import { createEffect, Show } from 'solid-js';
import styles from './SearchInput.module.css';
import type { SearchInputProps } from './SearchInput.types';

export default function SearchInput(props: SearchInputProps) {
  let input: HTMLInputElement | undefined;
  createEffect(() => {
    if (props.focused) input?.focus();
  });

  return (
    <div
      class={styles.field}
      classList={{
        [styles['field--sm']]: props.size === 'sm',
        [styles['field--lg']]: props.size === 'lg',
      }}
    >
      <span class={styles.icon}>
        <Search />
      </span>
      <input
        class={styles.input}
        type="search"
        enterkeyhint="search"
        autocomplete="off"
        aria-label={props.label ?? 'Buscar'}
        placeholder={props.placeholder}
        ref={input}
        value={props.value}
        onInput={(event) => props.onInput(event.currentTarget.value)}
      />
      <Show when={props.value !== ''}>
        <button
          type="button"
          class={styles.clear}
          data-part="search-clear"
          aria-label={`Limpiar ${(props.label ?? 'búsqueda').toLowerCase()}`}
          onClick={() => props.onInput('')}
        >
          <X />
        </button>
      </Show>
    </div>
  );
}
