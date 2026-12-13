// Hoja para elegir de una lista. Se abre con `overlay.sheet(SelectSheet, props)`
// (o con SelectRow) y resuelve con los ids elegidos.
import CheckIcon from 'lucide-solid/icons/check';
import PlusIcon from 'lucide-solid/icons/plus';
import CloseIcon from 'lucide-solid/icons/x';
import { For, Show } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import Button from '../../actions/Button/Button';
import Menu from '../../actions/Menu/Menu';
import Checkbox from '../../controls/Checkbox/Checkbox';
import SearchInput from '../../controls/SearchInput/SearchInput';
import Sheet from '../Sheet/Sheet';
import { useSelectSheet } from './SelectSheet.hooks';
import styles from './SelectSheet.module.css';
import type { SelectItem, SelectSheetProps } from './SelectSheet.types';

function ItemText(props: { item: SelectItem }) {
  return (
    <>
      {props.item.leading?.()}
      <Show when={props.item.icon}>
        {(icon) => (
          <Dynamic
            component={icon()}
            class={styles.icon}
            data-tone={props.item.tone}
          />
        )}
      </Show>
      <span class={styles.text}>
        <span class={styles.title}>{props.item.title}</span>
        <Show when={props.item.description}>
          <span class={styles.description}>{props.item.description}</span>
        </Show>
      </span>
      <Show when={props.item.tag}>
        <span class={styles.tag} data-part="select-tag">
          {props.item.tag}
        </span>
      </Show>
    </>
  );
}

export default function SelectSheet(props: SelectSheetProps) {
  const sheet = useSelectSheet(props);

  return (
    <Sheet
      open={props.open}
      onClose={props.onClose}
      title={props.title}
      subtitle={props.subtitle}
      closeButton={props.closeButton}
      autofocus={props.autofocus}
    >
      {/* El cuerpo de Sheet no trae margen lateral: lo pone este contenido. */}
      <div class={styles.content} data-part="select-content">
        <Show when={props.description}>
          <p class={styles.intro}>{props.description}</p>
        </Show>
        <Show when={sheet.searchable()}>
          <SearchInput
            value={sheet.query()}
            label={props.searchLabel ?? 'Buscar'}
            placeholder={props.searchLabel ?? 'Buscar'}
            onInput={sheet.setQuery}
          />
        </Show>
        <div class={styles.list} data-part="select-list">
          <Show when={props.selection === 'single' && props.noneLabel}>
            {(label) => (
              <div class={styles.entry}>
                <button
                  type="button"
                  class={styles.option}
                  data-part="select-item"
                  aria-pressed={sheet.selected().length === 0}
                  onClick={() => sheet.choose(null)}
                >
                  <span class={styles.text}>
                    <span class={styles.title}>{label()}</span>
                  </span>
                  <Show when={sheet.selected().length === 0}>
                    <CheckIcon class={styles.check} aria-hidden="true" />
                  </Show>
                </button>
              </div>
            )}
          </Show>
          <For
            each={sheet.sections()}
            fallback={
              <p class={styles.empty}>
                {sheet.items().length === 0
                  ? (props.emptyLabel ?? 'Nada coincide.')
                  : 'Nada coincide.'}
              </p>
            }
          >
            {(section) => (
              // biome-ignore lint/a11y/useSemanticElements: fieldset arrastra estilos de formulario que no queremos
              <div role="group" aria-label={section.group?.title}>
                <Show
                  when={section.group !== null || sheet.sections().length > 1}
                >
                  <h3 class={styles.heading} data-part="select-heading">
                    {section.group?.title ?? props.ungroupedTitle ?? 'Otros'}
                  </h3>
                </Show>
                <For each={section.items}>
                  {(item) => (
                    <div class={styles.entry}>
                      {props.selection === 'single' ? (
                        <button
                          type="button"
                          class={styles.option}
                          data-part="select-item"
                          aria-pressed={sheet.isSelected(item.id)}
                          onClick={() => sheet.choose(item.id)}
                        >
                          <ItemText item={item} />
                          <Show when={sheet.isSelected(item.id)}>
                            <CheckIcon
                              class={styles.check}
                              aria-hidden="true"
                            />
                          </Show>
                        </button>
                      ) : (
                        // biome-ignore lint/a11y/noLabelWithoutControl: el input va dentro de Checkbox
                        <label class={styles.option} data-part="select-item">
                          <Checkbox
                            checked={sheet.isSelected(item.id)}
                            disabled={
                              sheet.full() && !sheet.isSelected(item.id)
                            }
                            onChange={() => sheet.toggle(item.id)}
                          />
                          <ItemText item={item} />
                        </label>
                      )}
                      <Show when={sheet.actions(item)}>
                        {(actions) => (
                          <div class={styles.actions}>
                            <Menu
                              label={`Opciones de «${item.title}»`}
                              trigger={{ icon: props.manage?.menuIcon }}
                              items={actions()}
                            />
                          </div>
                        )}
                      </Show>
                    </div>
                  )}
                </For>
              </div>
            )}
          </For>
        </div>
        <Show when={props.create}>
          {(create) => (
            <div>
              <Button icon={PlusIcon} onClick={sheet.create}>
                {create().label}
              </Button>
            </div>
          )}
        </Show>
        <Show when={sheet.mode() === 'confirm'}>
          <div class={styles.footer} data-part="select-footer">
            <p class={styles.count}>
              {sheet.selected().length}{' '}
              {sheet.selected().length === 1 ? 'elegido' : 'elegidos'}
            </p>
            <div class={styles.row}>
              <Button icon={CloseIcon} onClick={sheet.clear}>
                Quitar
              </Button>
              <Button
                icon={CheckIcon}
                variant="solid"
                tone="accent"
                onClick={sheet.confirm}
              >
                {props.confirmLabel ?? 'Aplicar'}
              </Button>
            </div>
          </div>
        </Show>
      </div>
    </Sheet>
  );
}
