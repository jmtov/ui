// Placeholder de carga para una lista de filas (ListRow): arte + dos líneas de
// texto, para que el layout no salte cuando llegan los datos.
import { For } from 'solid-js';
import Bone from '../Bone/Bone';
import styles from './RowSkeleton.module.css';

export default function RowSkeleton(props: { itemCount?: number }) {
  return (
    <ul class={styles.list}>
      <For each={Array.from({ length: props.itemCount ?? 6 })}>
        {() => (
          <li class={styles.row}>
            <Bone className={styles.art} />
            <div class={styles.titles}>
              <Bone className={styles.title} />
              <Bone className={styles.subtitle} />
            </div>
          </li>
        )}
      </For>
    </ul>
  );
}
