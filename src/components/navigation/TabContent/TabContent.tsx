// El contenido de unas pestañas: el que sale se desvanece hacia donde queda su
// pestaña y el nuevo entra del lado contrario.
import { useTabContent } from './TabContent.hooks';
import styles from './TabContent.module.css';
import type { TabContentProps } from './TabContent.types';

export default function TabContent<K extends string>(
  props: TabContentProps<K>,
) {
  let element: HTMLDivElement | undefined;
  const content = useTabContent<K>({
    current: () => props.current,
    order: () => props.order,
    element: () => element,
  });

  return (
    <div
      ref={element}
      class={[styles.content, props.class].filter(Boolean).join(' ')}
      data-part="tab-content"
      data-phase={content.phase()}
      data-dir={content.way()}
    >
      {props.children(content.shown)}
    </div>
  );
}
