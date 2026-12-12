// Fila con deslizador: la etiqueta enlaza con el control (labelFor) y el valor
// va a la derecha del control. El marcado y el CSS del control están en Slider.
import { createUniqueId, splitProps } from 'solid-js';
import Slider from '../../controls/Slider/Slider';
import FieldRow from '../FieldRow/FieldRow';
import styles from './SliderRow.module.css';
import type { SliderRowProps } from './SliderRow.types';

export default function SliderRow(props: SliderRowProps) {
  const id = createUniqueId();
  const [local, control] = splitProps(props, [
    'label',
    'icon',
    'error',
    'hint',
    'valueText',
    'class',
  ]);

  return (
    <FieldRow
      label={local.label}
      icon={local.icon}
      as="div"
      labelFor={id}
      class={local.class}
      labelClass={styles.label}
      error={local.error}
      hint={local.hint}
      valueText={local.valueText}
    >
      <Slider
        {...control}
        id={id}
        class={styles.control}
        aria-invalid={local.error ? 'true' : undefined}
      />
    </FieldRow>
  );
}
