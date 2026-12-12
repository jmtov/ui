// La tarjeta de un documento, como la de la home de colaboradocs.
import Check from 'lucide-solid/icons/check';
import MessageSquare from 'lucide-solid/icons/message-square';
import Tag from 'lucide-solid/icons/tag';
import Users from 'lucide-solid/icons/users';
import { Show } from 'solid-js';
import { Menu } from '../../../src';
import { logLine } from '../../log';
import type { DocumentSample } from './example.constants';
import styles from './example.module.css';

export default function DocumentCard(props: { document: DocumentSample }) {
  return (
    <li class={styles.item}>
      <button
        type="button"
        class={styles.card}
        data-lift
        onClick={() => logLine(`Abrir: ${props.document.title}`)}
      >
        <span class={styles.meta} data-size="xs">
          {props.document.meta}
        </span>
        <span class={styles.title} data-size="lg">
          {props.document.title}
        </span>
        <Show when={props.document.description}>
          <span class={styles.description} data-size="sm">
            {props.document.description}
          </span>
        </Show>
        <Show when={props.document.labels}>
          <span class={styles.line}>
            <Tag class={styles.lineIcon} aria-hidden="true" />
            <span class={styles.clamp}>{props.document.labels}</span>
          </span>
        </Show>
        <span class={styles.line}>
          <Users class={styles.lineIcon} aria-hidden="true" />
          <span class={styles.clamp}>{props.document.people}</span>
        </span>
        <span class={styles.footer} data-size="xs">
          <span
            class={styles.stat}
            classList={{ [styles.pending]: props.document.threads > 0 }}
          >
            <MessageSquare aria-hidden="true" />
            {props.document.threads}
          </span>
          <span class={styles.stat}>
            <Check aria-hidden="true" />
            {props.document.approvals}
          </span>
          <span class={styles.time}>{props.document.time}</span>
        </span>
      </button>
      <div class={styles.menu}>
        <Menu
          label="Opciones"
          items={[
            { label: 'Fijar', onSelect: () => logLine('fijar') },
            {
              label: 'Archivar',
              tone: 'danger',
              onSelect: () => logLine('archivar'),
            },
          ]}
        />
      </div>
    </li>
  );
}
