// Botón con texto (y opcional ícono). Tonto: los atributos nativos (onClick,
// type, disabled, aria-*, data-*, ref…) van al <button>; con `href`, a un <a>.
// Los listeners del tooltip van con `on:` (nativos), así no pisan los de la app.
import { createSignal, Show, splitProps } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import { useTooltip } from '../../../hooks/useTooltip/useTooltip';
import styles from './Button.module.css';
import type { ButtonProps } from './Button.types';
import { isPlainClick, joinClasses } from './Button.utils';

type ClickHandler = (event: MouseEvent) => void;

export default function Button(props: ButtonProps) {
  const [local, native] = splitProps(props, [
    'class',
    'variant',
    'tone',
    'size',
    'icon',
    'pressed',
    'label',
    'href',
    'target',
    'rel',
    'keepFocus',
    'children',
    'onClick',
    'type',
    'disabled',
    'ref',
    'aria-label',
    'aria-pressed',
  ]);

  const [element, setElement] = createSignal<HTMLElement>();
  const tooltip = useTooltip(element, () => local.label ?? '');

  const isLink = () => !!local.href && !local.disabled;

  const setRef = (el: HTMLElement) => {
    setElement(el);
    const ref = local.ref;
    if (typeof ref === 'function') ref(el as HTMLButtonElement);
  };

  const callApp = (event: MouseEvent) => {
    const onClick = local.onClick as ClickHandler | undefined;
    onClick?.(event);
  };

  // Con enlace y clic normal: se evita la navegación y se llama a onClick
  // (navegar sin recargar). Con modificadores, o sin onClick, lo hace el navegador.
  const onClick = (event: MouseEvent) => {
    if (isLink()) {
      if (!isPlainClick(event, local.target)) return;
      if (!local.onClick) return;
      event.preventDefault();
    }
    callApp(event);
  };

  const keepFocus = (event: MouseEvent) => {
    if (local.keepFocus) event.preventDefault();
  };

  const tone = (): string | undefined =>
    local.tone && local.tone !== 'default'
      ? styles[`btn--${local.tone}`]
      : undefined;

  return (
    <Dynamic
      component={isLink() ? 'a' : 'button'}
      {...native}
      ref={setRef}
      href={isLink() ? local.href : undefined}
      target={isLink() ? local.target : undefined}
      rel={isLink() ? local.rel : undefined}
      type={isLink() ? undefined : (local.type ?? 'button')}
      disabled={local.disabled}
      class={joinClasses(
        styles.btn,
        styles[`btn--${local.variant ?? 'outline'}`],
        styles[`btn--${local.size ?? 'md'}`],
        tone(),
        local.tone && local.tone !== 'default' && styles['btn--toned'],
        local.pressed && styles['btn--active'],
        local.class,
      )}
      aria-label={local.label ?? local['aria-label']}
      aria-pressed={local.pressed ?? local['aria-pressed']}
      data-part="button"
      data-variant={local.variant ?? 'outline'}
      data-size={local.size ?? 'md'}
      data-tone={local.tone ?? 'default'}
      onClick={onClick}
      on:mousedown={keepFocus}
      on:pointerenter={tooltip.onPointerEnter}
      on:pointerleave={tooltip.onPointerLeave}
      on:pointerdown={tooltip.onPointerDown}
      on:focus={tooltip.onFocus}
      on:blur={tooltip.onBlur}
      on:contextmenu={tooltip.onContextMenu}
      on:touchstart={tooltip.onTouchStart}
      on:touchmove={tooltip.onTouchMove}
      on:touchend={(event: TouchEvent) => {
        // un long-press abrió el tooltip: se cancela el click que vendría después
        if (tooltip.endTouch() && event.cancelable) event.preventDefault();
      }}
      on:touchcancel={tooltip.onTouchCancel}
    >
      <Show when={local.icon}>
        {(icon) => (
          <span class={styles.btn__icon} aria-hidden="true">
            <Dynamic component={icon()} />
          </span>
        )}
      </Show>
      <Show when={local.children}>
        <span class={styles.btn__label}>{local.children}</span>
      </Show>
    </Dynamic>
  );
}
