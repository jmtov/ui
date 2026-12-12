// Deslizador de nivel: un input range nativo, con el valor a la derecha. Sin
// valor se ve el medio, apagado; el primer toque (o una tecla) lo fija.
import { createUniqueId, Show } from 'solid-js';
import FieldRow from '../FieldRow/FieldRow';
import styles from './SliderRow.module.css';
import type { SliderRowProps } from './SliderRow.types';
import { shownValue, valueText } from './SliderRow.utils';

export default function SliderRow(props: SliderRowProps) {
  const id = createUniqueId();
  const min = () => props.min ?? 0;
  const max = () => props.max ?? 10;
  const step = () => props.step ?? 1;
  const shown = () => shownValue(props.value, min(), max(), step());
  // de 0 a 1: dónde se dibuja la perilla
  const ratio = () => (shown() - min()) / (max() - min() || 1);
  const text = () => valueText(props.value, props.format);

  return (
    <FieldRow
      label={props.label}
      as="div"
      labelFor={id}
      class={props.class}
      labelClass={styles.label}
      error={props.error}
      hint={props.hint}
    >
      <div
        class={styles.box}
        data-part="slider-row"
        data-empty={props.value === undefined ? '' : undefined}
      >
        <div class={styles.line}>
          {/* El control de verdad va invisible; lo que se ve se dibuja encima,
              porque el nativo salta de un paso al otro sin transición. */}
          <div class={styles.control}>
            <input
              id={id}
              class={styles.input}
              type="range"
              min={min()}
              max={max()}
              step={step()}
              value={shown()}
              aria-valuetext={text()}
              aria-invalid={props.error ? 'true' : undefined}
              // el medio que se ve sin valor no dispara `input` si se toca ahí:
              // el primer toque lo fija
              onPointerDown={(event) => {
                // Safari no lo enfoca al hacer clic, y sin foco no hay flechas
                event.currentTarget.focus({ preventScroll: true });
                if (props.value === undefined) props.onChange(shown());
              }}
              onInput={(event) =>
                props.onChange(Number(event.currentTarget.value))
              }
            />
            <div
              class={styles.visual}
              style={{ '--_ratio': ratio() }}
              aria-hidden="true"
            >
              <span class={styles.track} />
              <span class={styles.fill} />
              <span class={styles.thumb} />
            </div>
          </div>
          <span class={styles.value} data-part="slider-row-value">
            {text()}
          </span>
        </div>
        <Show when={props.ends}>
          {(ends) => (
            <div class={styles.ends} data-part="slider-row-ends">
              <span>{ends()[0]}</span>
              <span>{ends()[1]}</span>
            </div>
          )}
        </Show>
      </div>
    </FieldRow>
  );
}
