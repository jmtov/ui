// Filas juntas en una tarjeta, con título (y acciones a su derecha) y nota opcionales.
// Con `bare`, sin tarjeta: una sección con título y contenido libre.
import { Show } from 'solid-js';
import SectionTitle from '../../content/SectionTitle/SectionTitle';
import TitleBar from '../../content/TitleBar/TitleBar';
import HelperText from '../HelperText/HelperText';
import styles from './Group.module.css';
import type { GroupProps } from './Group.types';

export default function Group(props: GroupProps) {
  return (
    <Show when={props.bare} fallback={<GroupCard {...props} />}>
      <GroupBare {...props} />
    </Show>
  );
}

// Sin tarjeta: título de sección y contenido libre debajo. Cada variante tiene
// sus propias clases, así que anidar una dentro de otra no mezcla reglas.
function GroupBare(props: GroupProps) {
  return (
    <section
      data-part="group"
      data-bare=""
      class={props.class ? `${styles.bare} ${props.class}` : styles.bare}
    >
      <Show when={props.title || props.actions}>
        <SectionTitle as={props.as ?? 'h3'} actions={props.actions}>
          {props.title}
        </SectionTitle>
      </Show>
      <div class={styles.content}>{props.children}</div>
      <Show when={props.hint}>
        <HelperText data-part="group-hint">{props.hint}</HelperText>
      </Show>
    </section>
  );
}

function GroupCard(props: GroupProps) {
  return (
    <div
      data-part="group"
      class={props.class ? `${styles.group} ${props.class}` : styles.group}
    >
      <Show when={props.title || props.actions}>
        <TitleBar actions={props.actions} class={styles.titleBar}>
          <Show when={props.title}>
            <h3 data-part="group-title" class={styles.title}>
              {props.title}
            </h3>
          </Show>
        </TitleBar>
      </Show>
      <div class={styles.card}>{props.children}</div>
      <Show when={props.hint}>
        <HelperText data-part="group-hint">{props.hint}</HelperText>
      </Show>
    </div>
  );
}
