// Selector de archivo: un botón, y la zona acepta archivos soltados. Reemplaza al
// input nativo, que sale en el idioma del navegador. El input sigue (oculto)
// para abrir el selector del sistema; el botón es el control accesible.

import FileTextIcon from 'lucide-solid/icons/file-text';
import UploadIcon from 'lucide-solid/icons/upload';
import { Show, splitProps, useContext } from 'solid-js';
import Button from '../../actions/Button/Button';
import {
  FieldContext,
  useFieldA11y,
} from '../../fields/FieldRow/FieldRow.context';
import { useFileInput } from './FileInput.hooks';
import styles from './FileInput.module.css';
import type { FileInputProps } from './FileInput.types';
import { formatSize } from './FileInput.utils';

export default function FileInput(props: FileInputProps) {
  const [local, button] = splitProps(props, [
    'accept',
    'file',
    'onFile',
    'showFile',
    'zoneHint',
    'dropLabel',
    'buttonLabel',
    'variant',
    'reading',
    'hint',
    'zoneTitle',
    'changeLabel',
    'class',
  ]);
  const picker = useFileInput(() => local.onFile);
  // el botón tiene su propio texto: de la fila solo toma la descripción
  const a11y = useFieldA11y(button);
  const field = useContext(FieldContext);
  // en una fila: «Archivo, Elegir archivo», no solo la etiqueta
  const name = () =>
    button['aria-labelledby'] ??
    (field && button.id ? `${field.labelId} ${button.id}` : undefined);
  const buttonText = () => local.buttonLabel ?? 'Elegir archivo';

  const dropzone = () => local.variant === 'dropzone';

  return (
    /* acepta archivos soltados; el control accesible es el botón de adentro */
    // biome-ignore lint/a11y/noStaticElementInteractions: zona para soltar archivos; el control accesible es el botón
    <div
      class={[styles.picker, local.class].filter(Boolean).join(' ')}
      data-part="file-picker"
      data-variant={local.variant ?? 'inline'}
      data-dragging={picker.dragging() ? '' : undefined}
      classList={{
        [styles.dragging]: picker.dragging() && !dropzone(),
        [styles.dropzone]: dropzone(),
      }}
      onDragEnter={picker.onDragEnter}
      onDragOver={picker.onDragOver}
      onDragLeave={picker.onDragLeave}
      onDrop={picker.onDrop}
    >
      <input
        ref={picker.setInput}
        type="file"
        accept={local.accept}
        hidden
        onChange={(event) => picker.pick(event.currentTarget.files?.[0])}
      />
      <Show
        when={dropzone()}
        fallback={
          <>
            <Show
              when={local.showFile !== false && local.file}
              fallback={
                <Show
                  when={picker.dragging() || (!local.file && local.zoneHint)}
                >
                  <span class={styles.hint}>
                    {picker.dragging()
                      ? (local.dropLabel ?? 'Suéltalo aquí')
                      : local.zoneHint}
                  </span>
                </Show>
              }
            >
              {(file) => (
                <span class={styles.name}>
                  <FileTextIcon class={styles.fileIcon} aria-hidden="true" />
                  <span class={styles.fileName}>{file().name}</span>
                  <span class={styles.size}>{formatSize(file().size)}</span>
                </span>
              )}
            </Show>
            <Button
              {...button}
              aria-describedby={a11y['aria-describedby']}
              aria-labelledby={name()}
              // suelto y con nombre propio: el nombre no tapa lo que dice el botón
              aria-label={
                button['aria-label']
                  ? `${button['aria-label']}: ${buttonText()}`
                  : undefined
              }
              size="sm"
              icon={UploadIcon}
              onClick={picker.openPicker}
            >
              {buttonText()}
            </Button>
          </>
        }
      >
        <Show
          when={local.file}
          fallback={
            <button
              {...button}
              type="button"
              class={styles.zone}
              data-part="file-zone"
              data-flat
              aria-describedby={a11y['aria-describedby']}
              onClick={picker.openPicker}
            >
              <UploadIcon class={styles.zoneIcon} aria-hidden="true" />
              <span class={styles.zoneTitle}>
                {picker.dragging()
                  ? (local.dropLabel ?? 'Suéltalo aquí')
                  : (local.zoneTitle ?? 'Arrastra tu archivo aquí')}
              </span>
              <span class={styles.zoneSub}>
                {local.buttonLabel ?? 'o haz clic para elegirlo'}
              </span>
              <Show when={local.hint}>
                <span class={styles.zoneHint} data-part="file-zone-hint">
                  {local.hint}
                </span>
              </Show>
            </button>
          }
        >
          {(file) => (
            <div class={styles.chip} data-part="file-chip">
              <FileTextIcon class={styles.chipIcon} aria-hidden="true" />
              <span class={styles.chipName}>
                {file().name}
                <span class={styles.size}>
                  {local.reading ? 'Leyendo…' : formatSize(file().size)}
                </span>
              </span>
              <Button
                {...button}
                aria-describedby={a11y['aria-describedby']}
                size="sm"
                icon={UploadIcon}
                disabled={local.reading}
                onClick={picker.openPicker}
              >
                {local.changeLabel ?? 'Cambiar archivo'}
              </Button>
            </div>
          )}
        </Show>
      </Show>
    </div>
  );
}
