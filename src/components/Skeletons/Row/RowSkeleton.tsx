// Placeholder de carga para una lista de filas (ListRow): arte + dos líneas de
// texto, para que el layout no salte cuando llegan los datos.
import { For } from 'solid-js';
import Skeleton from '../Skeleton/Skeleton';
import styles from './RowSkeleton.module.css';

export default function RowSkeleton(props: { itemCount?: number }) {
  return (
    <ul class={styles.list}>
      <For each={Array.from({ length: props.itemCount ?? 6 })}>
        {() => (
          <li class={styles.row}>
            <Skeleton class={styles.art} />
            <div class={styles.titles}>
              <Skeleton class={styles.title} />
              <Skeleton class={styles.subtitle} />
            </div>
          </li>
        )}
      </For>
    </ul>
  );
}
