// Deslizador de nivel: un input range nativo; con showValue, el valor a la derecha. Sin
// valor se ve el medio, apagado; el primer toque (o una tecla) lo fija.
import { Show, splitProps } from 'solid-js';
import { useFieldA11y } from '../../fields/FieldRow/FieldRow.context';
import styles from './Slider.module.css';
import type { SliderProps } from './Slider.types';
import { shownValue, valueText } from './Slider.utils';

export default function Slider(props: SliderProps) {
  const [local, native] = splitProps(props, [
    'value',
    'onChange',
    'min',
    'max',
    'step',
    'format',
    'showValue',
    'ends',
    'class',
  ]);
  const min = () => local.min ?? 0;
  const max = () => local.max ?? 10;
  const step = () => local.step ?? 1;
  const shown = () => shownValue(local.value, min(), max(), step());
  // de 0 a 1: dónde se dibuja la perilla
  const ratio = () => (shown() - min()) / (max() - min() || 1);
  const text = () => valueText(local.value, local.format);
  const a11y = useFieldA11y(native);

  return (
    <div
      class={[styles.box, local.class].filter(Boolean).join(' ')}
      data-part="slider-row"
      data-empty={local.value === undefined ? '' : undefined}
      data-value={local.showValue ? '' : undefined}
    >
      <div class={styles.line}>
        {/* El control de verdad va invisible; lo que se ve se dibuja encima,
            porque el nativo salta de un paso al otro sin transición. */}
        <div class={styles.control}>
          <input
            {...native}
            {...a11y}
            class={styles.input}
            type="range"
            min={min()}
            max={max()}
            step={step()}
            value={shown()}
            aria-valuetext={text()}
            // el medio que se ve sin valor no dispara `input` si se toca ahí:
            // el primer toque lo fija
            onPointerDown={(event) => {
              // Safari no lo enfoca al hacer clic, y sin foco no hay flechas
              event.currentTarget.focus({ preventScroll: true });
              if (local.value === undefined) local.onChange(shown());
            }}
            onInput={(event) =>
              local.onChange(Number(event.currentTarget.value))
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
        <Show when={local.showValue}>
          <span class={styles.value} data-part="slider-row-value">
            {text()}
          </span>
        </Show>
      </div>
      <Show when={local.ends}>
        {(ends) => (
          <div class={styles.ends} data-part="slider-row-ends">
            <span>{ends()[0]}</span>
            <span>{ends()[1]}</span>
          </div>
        )}
      </Show>
    </div>
  );
}
