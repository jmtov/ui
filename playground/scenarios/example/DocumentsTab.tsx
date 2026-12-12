// La pestaña de documentos: buscador, tarjetas y archivados.
import Archive from 'lucide-solid/icons/archive';
import Clock from 'lucide-solid/icons/clock';
import Plus from 'lucide-solid/icons/plus';
import SearchX from 'lucide-solid/icons/search-x';
import Sliders from 'lucide-solid/icons/sliders-horizontal';
import { createSignal, For, Show } from 'solid-js';
import {
  Button,
  Chip,
  Collapsible,
  EmptyState,
  ListRow,
  RowSkeleton,
  SearchInput,
  SectionTitle,
  StatusChip,
  SwipeRow,
} from '../../../src';
import { logLine } from '../../log';
import DocumentCard from './DocumentCard';
import { ARCHIVED, DOCUMENTS, TOPICS } from './example.constants';
import styles from './example.module.css';
import { matching } from './example.utils';

export default function DocumentsTab() {
  const [query, setQuery] = createSignal('');
  const visible = () => matching(DOCUMENTS, query());
  // cada tema se enciende y apaga por separado: para eso son los chips
  const [topics, setTopics] = createSignal<string[]>([]);
  const toggle = (id: string) =>
    setTopics((list) =>
      list.includes(id) ? list.filter((x) => x !== id) : [...list, id],
    );

  return (
    <div class={styles.listing}>
      <div class={styles.toolbar}>
        <div class={styles.search}>
          <SearchInput
            value={query()}
            onInput={setQuery}
            placeholder="Buscar documentos"
          />
        </div>
        <Button icon={Sliders} onClick={() => logLine('Filtros')}>
          Filtros
        </Button>
      </div>
      <div class={styles.chips}>
        <For each={TOPICS}>
          {(topic) => (
            <Chip
              active={topics().includes(topic.id)}
              onClick={() => toggle(topic.id)}
            >
              {topic.name}
            </Chip>
          )}
        </For>
      </div>
      <Show when={query()}>
        <p class={styles.summary} data-size="xs">
          {visible().length} de {DOCUMENTS.length}
        </p>
      </Show>

      <Show
        when={visible().length > 0}
        fallback={
          <EmptyState
            compact
            icon={SearchX}
            title="Ningún documento coincide"
            description="Cambia la búsqueda para ver otros resultados."
            action={{ label: 'Quitar', onClick: () => setQuery('') }}
          />
        }
      >
        <ul class={styles.grid}>
          <For each={visible()}>
            {(document) => <DocumentCard document={document} />}
          </For>
          <li class={styles.item}>
            <button
              type="button"
              class={styles.add}
              onClick={() => logLine('Nuevo documento')}
            >
              <Plus class={styles.addIcon} aria-hidden="true" />
              <span class={styles.addLabel} data-size="md">
                Nuevo documento
              </span>
              <span class={styles.meta} data-size="xs">
                Desde cero, Word, Markdown o JSON
              </span>
            </button>
          </li>
        </ul>
      </Show>

      <SectionTitle icon={Clock} count={2}>
        Recientes
      </SectionTitle>
      <div>
        <SwipeRow
          icon={<Archive />}
          onTrigger={() => logLine('archivar reciente')}
        >
          <ListRow
            title="Acta 01 de la asamblea"
            subtitle="Desliza para archivar"
            trailing={<StatusChip tone="ok">Aprobada</StatusChip>}
            onClick={() => logLine('abrir reciente')}
          />
        </SwipeRow>
        <ListRow
          title="Guía de bienvenida"
          subtitle="Editada ayer"
          favorite
          trailing={<StatusChip tone="warn">En revisión</StatusChip>}
        />
        <RowSkeleton itemCount={1} />
      </div>

      <Collapsible
        class={styles.archived}
        title="Archivados"
        note={`(${ARCHIVED.length})`}
        noteAlways
        defaultOpen={false}
      >
        <p class={styles.hint} data-size="sm">
          Solo los ven admins y no se pueden abrir.
        </p>
        <ul class={styles.list}>
          <For each={ARCHIVED}>
            {(item) => (
              <li class={styles.listItem} data-size="md">
                <span>{item.title}</span>
                <span class={styles.meta} data-size="xs">
                  {item.meta}
                </span>
              </li>
            )}
          </For>
        </ul>
      </Collapsible>
    </div>
  );
}
