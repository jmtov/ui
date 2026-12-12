// Selector de archivo en una fila: botón, y el control acepta archivos soltados. Reemplaza al input
// nativo, que sale en el idioma del navegador. El input sigue (oculto) para abrir
// el selector del sistema; el botón es el control accesible.

import FileTextIcon from 'lucide-solid/icons/file-text';
import UploadIcon from 'lucide-solid/icons/upload';
import { createUniqueId, Show } from 'solid-js';
import Button from '../Button/Button';
import FieldRow from '../FieldRow/FieldRow';
import { useFilePicker } from './FilePicker.hooks';
import styles from './FilePicker.module.css';
import type { FilePickerProps } from './FilePicker.types';
import { formatSize } from './FilePicker.utils';

export default function FilePicker(props: FilePickerProps) {
  const id = createUniqueId();
  const picker = useFilePicker(() => props.onFile);
  const buttonText = () => props.buttonLabel ?? 'Elegir archivo';

  return (
    <FieldRow
      label={props.label}
      as="div"
      labelFor={id}
      class={props.class}
      error={props.error}
      hint={props.hint}
    >
      {/* acepta archivos soltados; el control accesible es el botón de adentro */}
      {/* biome-ignore lint/a11y/noStaticElementInteractions: zona para soltar archivos; el control accesible es el botón */}
      <div
        class={styles.picker}
        data-part="file-picker"
        classList={{ [styles.dragging]: picker.dragging() }}
        onDragEnter={picker.onDragEnter}
        onDragOver={picker.onDragOver}
        onDragLeave={picker.onDragLeave}
        onDrop={picker.onDrop}
      >
        <input
          ref={picker.setInput}
          type="file"
          accept={props.accept}
          hidden
          onChange={(event) => picker.pick(event.currentTarget.files?.[0])}
        />
        <Show
          when={props.file}
          fallback={
            <Show when={picker.dragging() || props.zoneHint}>
              <span class={styles.hint}>
                {picker.dragging()
                  ? (props.dropLabel ?? 'Suéltalo aquí')
                  : props.zoneHint}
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
        <Button id={id} size="sm" icon={UploadIcon} onClick={picker.openPicker}>
          {buttonText()}
        </Button>
      </div>
    </FieldRow>
  );
}
