// Botón redondo con un solo ícono. Único lugar donde se gestiona el tamaño y el
// estado activo de los botones-ícono. Los atributos nativos van al <button>; los
// listeners del tooltip van con `on:` (nativos), así no pisan los de la app.
import { createSignal, splitProps } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import { useTap } from '../../../hooks/useTap/useTap';
import { useTooltip } from '../../../hooks/useTooltip/useTooltip';
import styles from './IconButton.module.css';
import type { IconButtonProps } from './IconButton.types';

export default function IconButton(props: IconButtonProps) {
  const [local, native] = splitProps(props, [
    'label',
    'icon',
    'onClick',
    'size',
    'variant',
    'autoSize',
    'pressed',
    'tooltip',
    'keepFocus',
    'class',
    'disabled',
    'aria-pressed',
  ]);

  // La acción corre en el `touchend` (ver useTap): en el celular el `click` a
  // veces no llega.
  const tap = useTap({
    onTap: () => local.onClick?.(),
    handleTouch: () => true,
    disabled: () => !!local.disabled,
  });

  // Su `label` también es su tooltip: con el mouse al dejarlo encima, en el
  // celular con un long-press (que no ejecuta la acción del botón).
  const [button, setButton] = createSignal<HTMLElement>();
  const tooltip = useTooltip(button, () => local.tooltip ?? local.label);

  return (
    <Dynamic
      component="button"
      {...native}
      ref={setButton}
      type="button"
      data-part="icon-button"
      data-variant={local.variant ?? 'ghost'}
      class={[
        styles['icon-btn'],
        styles[`icon-btn--${local.size ?? 'sm'}`],
        styles[`icon-btn--${local.variant ?? 'ghost'}`],
        local.class,
      ]
        .filter(Boolean)
        .join(' ')}
      classList={{
        [styles['icon-btn--on']]: !!local.pressed,
        [styles['icon-btn--auto-width']]:
          local.autoSize === 'width' || local.autoSize === 'both',
        [styles['icon-btn--auto-height']]:
          local.autoSize === 'height' || local.autoSize === 'both',
      }}
      aria-label={local.label}
      aria-pressed={local.pressed ?? local['aria-pressed']}
      disabled={local.disabled}
      onClick={tap.onClick}
      on:mousedown={(event: MouseEvent) => {
        if (local.keepFocus) event.preventDefault();
      }}
      on:pointerenter={tooltip.onPointerEnter}
      on:pointerleave={tooltip.onPointerLeave}
      on:pointerdown={tooltip.onPointerDown}
      on:focus={tooltip.onFocus}
      on:blur={tooltip.onBlur}
      on:contextmenu={tooltip.onContextMenu}
      on:touchstart={(event) => {
        tap.onTouchStart(event);
        tooltip.onTouchStart(event);
      }}
      on:touchmove={tooltip.onTouchMove}
      on:touchend={(event) => {
        // un long-press abrió el tooltip: no es un tap, y se cancela el click
        // que vendría después
        if (tooltip.endTouch()) {
          if (event.cancelable) event.preventDefault();
          return;
        }
        tap.onTouchEnd(event);
      }}
      on:touchcancel={(event) => {
        tap.onTouchCancel(event);
        tooltip.onTouchCancel();
      }}
    >
      <Dynamic component={local.icon} />
    </Dynamic>
  );
}
