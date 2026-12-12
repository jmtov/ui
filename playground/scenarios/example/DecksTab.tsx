// Presentaciones: vistas, portadas, una cargando y el aviso sin conexión.
import Check from 'lucide-solid/icons/check';
import Grid from 'lucide-solid/icons/layout-grid';
import List from 'lucide-solid/icons/list';
import WifiOff from 'lucide-solid/icons/wifi-off';
import { createSignal, For, Show } from 'solid-js';
import {
  GridItem,
  GridItemSkeleton,
  ItemGrid,
  ListRow,
  SectionTitle,
  SegmentedControl,
  Skeleton,
  Snackbar,
  Tabs,
  TextMarquee,
} from '../../../src';
import { logLine } from '../../log';
import { DECKS } from './example.constants';
import styles from './example.module.css';

export default function DecksTab() {
  const [owner, setOwner] = createSignal('mine');
  const [view, setView] = createSignal<'grid' | 'list'>('grid');
  const [offline, setOffline] = createSignal(true);

  return (
    <div class={styles.listing}>
      <div class={styles.toolbar}>
        <Tabs
          compact
          label="De quién"
          tabs={[
            { key: 'mine', name: 'Mías' },
            { key: 'team', name: 'Equipo' },
          ]}
          active={owner()}
          onSelect={setOwner}
        />
        <SegmentedControl
          aria-label="Vista"
          options={[
            { id: 'grid', name: 'Cuadrícula', icon: Grid },
            { id: 'list', name: 'Lista', icon: List },
          ]}
          value={view()}
          onChange={setView}
        />
      </div>

      <div class={styles.live}>
        <span class={styles.meta}>Presentando ahora</span>
        <TextMarquee text="Presupuesto compartido para el año que viene: lo que entra, lo que sale y lo que falta decidir" />
      </div>

      <SectionTitle count={DECKS.length}>Presentaciones</SectionTitle>
      <Show
        when={view() === 'grid'}
        fallback={
          <div>
            <For each={DECKS}>
              {(deck) => (
                <ListRow
                  title={deck.title}
                  subtitle={deck.subtitle}
                  onClick={() => logLine(deck.title)}
                />
              )}
            </For>
          </div>
        }
      >
        <ItemGrid>
          <For each={DECKS}>
            {(deck) => (
              <GridItem
                title={deck.title}
                subtitle={deck.subtitle}
                aspectRatio="16 / 9"
                onClick={() => logLine(deck.title)}
              />
            )}
          </For>
        </ItemGrid>
      </Show>

      <SectionTitle>Cargando</SectionTitle>
      <GridItemSkeleton itemCount={3} aspectRatio="16 / 9" />
      <Skeleton width="40%" height="1rem" />

      <Show when={offline()}>
        <Snackbar
          icon={<WifiOff />}
          message="Sin conexión"
          detail="Lo que anotes se guarda en este dispositivo."
          action={{
            label: 'Reintentar',
            icon: <Check />,
            onClick: () => logLine('reintentar'),
          }}
          onClose={() => setOffline(false)}
        />
      </Show>
    </div>
  );
}
