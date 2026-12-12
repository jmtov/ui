// Placeholder de carga para una grilla (GridItem): arte + título, con el mismo
// layout que la grilla real para que no salte al llegar los datos.
import { For } from 'solid-js';
import gridStyles from '../../../lists/GridItem/GridItem.module.css';
import ItemGrid from '../../../lists/ItemGrid/ItemGrid';
import Skeleton from '../Skeleton/Skeleton';
import styles from './GridItemSkeleton.module.css';

export default function GridItemSkeleton(props: {
  itemCount?: number;
  // Debe calzar con el `aspectRatio` del GridItem real; si no, la grilla salta
  // al llegar los datos. Default: cuadrado.
  aspectRatio?: string;
}) {
  return (
    <ItemGrid>
      <For each={Array.from({ length: props.itemCount ?? 8 })}>
        {() => (
          <div class={gridStyles.item}>
            <Skeleton
              class={gridStyles.item__art}
              height="auto"
              style={{ 'aspect-ratio': props.aspectRatio }}
            />
            <Skeleton class={styles.title} />
          </div>
        )}
      </For>
    </ItemGrid>
  );
}
