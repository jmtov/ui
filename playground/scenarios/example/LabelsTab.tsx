// Etiquetas: la lista, las opciones de una y la hoja para crear otra.
import Palette from 'lucide-solid/icons/palette';
import Plus from 'lucide-solid/icons/plus';
import Shapes from 'lucide-solid/icons/shapes';
import Star from 'lucide-solid/icons/star';
import Tag from 'lucide-solid/icons/tag';
import Users from 'lucide-solid/icons/users';
import { createSignal } from 'solid-js';
import {
  Button,
  ColorRow,
  EmptyState,
  FileRow,
  Group,
  IconRow,
  SelectRow,
  SelectSheet,
  showToast,
  useOverlay,
} from '../../../src';
import { logLine } from '../../log';
import { COLORS, PEOPLE } from './example.constants';
import styles from './example.module.css';
import LabelSheet from './LabelSheet';

export default function LabelsTab() {
  const overlay = useOverlay();
  const [creating, setCreating] = createSignal(false);
  const [color, setColor] = createSignal(COLORS[0].id);
  const [icon, setIcon] = createSignal('tag');
  const [people, setPeople] = createSignal<string[]>(['ana']);

  async function share() {
    const chosen = await overlay.sheet(SelectSheet, {
      title: 'Compartir con',
      items: PEOPLE,
      selection: 'multiple' as const,
      selected: people(),
    });
    if (!chosen) return;
    setPeople(chosen);
    showToast('Compartida');
  }

  return (
    <div class={styles.listing}>
      <Group title="Cuidado" hint="La usan 3 documentos.">
        <ColorRow
          label="Color"
          icon={Palette}
          options={COLORS}
          value={color()}
          onChange={setColor}
        />
        <IconRow
          label="Ícono"
          icon={Shapes}
          options={[
            { id: 'tag', icon: Tag, name: 'Etiqueta' },
            { id: 'star', icon: Star, name: 'Estrella' },
          ]}
          value={icon()}
          onChange={setIcon}
        />
        <SelectRow
          label="Personas"
          icon={Users}
          items={PEOPLE}
          selection="multiple"
          value={people()}
          onChange={setPeople}
          placeholder="Nadie"
        />
        <FileRow label="Portada" onFile={() => logLine('portada')} />
      </Group>

      <div class={styles.actions}>
        <Button onClick={share}>Compartir</Button>
        <Button icon={Plus} onClick={() => setCreating(true)}>
          Nueva etiqueta
        </Button>
      </div>

      <EmptyState
        compact
        icon={Tag}
        title="No hay más etiquetas"
        description="Crea una para agrupar documentos."
      />

      <LabelSheet open={creating()} onClose={() => setCreating(false)} />
    </div>
  );
}
