// Fila con el selector de archivo: la etiqueta enlaza con el botón (labelFor).
// El marcado y el CSS del control están en FileInput.
import { createUniqueId, splitProps } from 'solid-js';
import FileInput from '../../controls/FileInput/FileInput';
import { formatSize } from '../../controls/FileInput/FileInput.utils';
import FieldRow from '../FieldRow/FieldRow';
import styles from './FileRow.module.css';
import type { FileRowProps } from './FileRow.types';

export default function FileRow(props: FileRowProps) {
  const id = createUniqueId();
  const [local, control] = splitProps(props, [
    'label',
    'icon',
    'error',
    'hint',
    'valueText',
    'class',
  ]);

  // el nombre del archivo va como texto del valor, salvo que la app diga otra cosa
  const fileText = () =>
    control.file
      ? `${control.file.name} · ${formatSize(control.file.size)}`
      : undefined;

  return (
    <FieldRow
      label={local.label}
      icon={local.icon}
      as="div"
      labelFor={id}
      class={local.class}
      error={local.error}
      hint={local.hint}
      valueText={
        local.valueText ??
        (control.variant === 'dropzone' ? undefined : fileText())
      }
    >
      <FileInput
        {...control}
        id={id}
        showFile={control.variant === 'dropzone' ? undefined : false}
        class={styles.control}
        aria-invalid={local.error ? 'true' : undefined}
      />
    </FieldRow>
  );
}
