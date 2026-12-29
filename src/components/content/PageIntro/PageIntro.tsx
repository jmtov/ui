// La tarjeta que abre una página de ajustes: ícono, nombre y para qué sirve. Tonta.
import { Dynamic } from 'solid-js/web';
import styles from './PageIntro.module.css';
import type { PageIntroProps } from './PageIntro.types';

export default function PageIntro(props: PageIntroProps) {
  return (
    <section
      class={`${styles.root} ${props.class ?? ''}`}
      data-part="page-intro"
    >
      <span class={styles.icon} aria-hidden="true">
        <Dynamic component={props.icon} />
      </span>
      <h1 class={styles.title}>{props.title}</h1>
      <p class={styles.text}>{props.text}</p>
    </section>
  );
}
