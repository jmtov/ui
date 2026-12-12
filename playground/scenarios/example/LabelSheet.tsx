// «Nueva etiqueta»: los controles sueltos, cada uno con su rótulo a mano.
import Heart from 'lucide-solid/icons/heart';
import Star from 'lucide-solid/icons/star';
import { createSignal, type JSX } from 'solid-js';
import {
  Button,
  ChipGroup,
  ColorPicker,
  FileInput,
  IconPicker,
  PickerInput,
  Sheet,
  Slider,
  TextArea,
} from '../../../src';
import { logLine } from '../../log';
import { COLORS, TOPICS } from './example.constants';
import styles from './example.module.css';

function Loose(props: { label: string; children: JSX.Element }) {
  return (
    <div class={styles.loose}>
      <span class={styles.meta}>{props.label}</span>
      {props.children}
    </div>
  );
}

export default function LabelSheet(props: {
  open: boolean;
  onClose: () => void;
}) {
  const [color, setColor] = createSignal(COLORS[0].id);
  const [icon, setIcon] = createSignal('star');
  const [topics, setTopics] = createSignal<string[]>([]);
  const [weight, setWeight] = createSignal<number | undefined>();
  const [day, setDay] = createSignal('2026-12-20');
  const [note, setNote] = createSignal('');

  return (
    <Sheet
      open={props.open}
      onClose={props.onClose}
      title="Nueva etiqueta"
      subtitle="Controles sueltos, sin fila"
    >
      <div class={styles.sheet}>
        <Loose label="Color">
          <ColorPicker
            aria-label="Color"
            options={COLORS}
            value={color()}
            onChange={setColor}
          />
        </Loose>
        <Loose label="Ícono">
          <IconPicker
            aria-label="Ícono"
            options={[
              { id: 'star', icon: Star, name: 'Estrella' },
              { id: 'heart', icon: Heart, name: 'Corazón' },
            ]}
            value={icon()}
            onChange={setIcon}
          />
        </Loose>
        <Loose label="Temas">
          <ChipGroup
            aria-label="Temas"
            options={TOPICS}
            value={topics()}
            onChange={setTopics}
          />
        </Loose>
        <Loose label="Importancia">
          <Slider
            aria-label="Importancia"
            value={weight()}
            onChange={setWeight}
            ends={['Baja', 'Alta']}
          />
        </Loose>
        <Loose label="Vigente hasta">
          <PickerInput
            aria-label="Vigente hasta"
            type="date"
            text={day()}
            value={day()}
            onInput={setDay}
          />
        </Loose>
        <Loose label="Nota">
          <TextArea aria-label="Nota" value={note()} onInput={setNote} />
        </Loose>
        <Loose label="Imagen">
          <FileInput
            aria-label="Imagen"
            zoneHint="Hasta 5 MB"
            onFile={() => logLine('imagen elegida')}
          />
        </Loose>
        <Button variant="solid" onClick={props.onClose}>
          Guardar
        </Button>
      </div>
    </Sheet>
  );
}
