// Una pantalla como la home de colaboradocs, con todos los componentes de la
// librería en un uso creíble. Con «Ver tamaños», cada texto dice su paso.
import Pin from 'lucide-solid/icons/pin';
import Settings from 'lucide-solid/icons/settings';
import { createSignal, For, Match, Switch } from 'solid-js';
import {
  Avatar,
  Button,
  Collapsible,
  IconButton,
  NavBar,
  PageTabs,
  ScreenHeader,
  SnackbarOutlet,
  TabContent,
} from '../../../src';
import { logLine } from '../../log';
import DecksTab from './DecksTab';
import DocumentCard from './DocumentCard';
import DocumentsTab from './DocumentsTab';
import { PINNED, SECTIONS, type SectionKey } from './example.constants';
import styles from './example.module.css';
import LabelsTab from './LabelsTab';
import TasksTab from './TasksTab';

export default function ExamplePage() {
  const [section, setSection] = createSignal<SectionKey>('documents');
  const [sizes, setSizes] = createSignal(false);

  return (
    <div class={styles.page} data-sizes={sizes() ? '' : undefined}>
      <div class={styles.tools}>
        <Button size="sm" pressed={sizes()} onClick={() => setSizes(!sizes())}>
          Ver tamaños
        </Button>
      </div>

      <ScreenHeader
        title="Juntanza del barrio"
        onBack={() => logLine('volver')}
        right={
          <>
            <IconButton
              label="Ajustes"
              icon={Settings}
              onClick={() => logLine('ajustes')}
            />
            <Avatar name="Ana Ejemplo" size="sm" />
          </>
        }
      />

      <h2 class={styles.display} data-size="display">
        Juntanza del barrio
      </h2>
      <p class={styles.lead} data-size="md">
        Actas, guías y propuestas de la juntanza. Lo que acordamos queda aquí,
        para leerlo y comentarlo entre todos.
      </p>

      <Collapsible
        inset
        title="Fijados"
        icon={Pin}
        note={`(${PINNED.length})`}
        noteAlways
      >
        <ul class={styles.grid}>
          <For each={PINNED}>
            {(document) => <DocumentCard document={document} />}
          </For>
        </ul>
      </Collapsible>

      <PageTabs
        label="Secciones"
        roomy
        tabs={SECTIONS}
        active={section()}
        onSelect={setSection}
      />

      <TabContent current={section()} order={SECTIONS.map((s) => s.key)}>
        {(shown) => (
          <Switch>
            <Match when={shown() === 'documents'}>
              <DocumentsTab />
            </Match>
            <Match when={shown() === 'decks'}>
              <DecksTab />
            </Match>
            <Match when={shown() === 'tasks'}>
              <TasksTab />
            </Match>
            <Match when={shown() === 'labels'}>
              <LabelsTab />
            </Match>
          </Switch>
        )}
      </TabContent>

      {/* la navegación del celular: la misma que las pestañas */}
      <NavBar
        label="Navegación"
        tabs={SECTIONS.map((item) => ({
          label: item.name,
          icon: item.icon,
          active: section() === item.key,
          onSelect: () => setSection(item.key),
        }))}
      />
      <SnackbarOutlet class="pg__snackbars" />
    </div>
  );
}
