// La figura que acompaña todos los pasos. Las capas están todas montadas y solo se ve
// la del paso: así cada una también sale con un fundido. Mientras algo está en curso se
// ven los dos dispositivos con los datos viajando entre ellos.
import Laptop from 'lucide-solid/icons/laptop';
import Smartphone from 'lucide-solid/icons/smartphone';
import { For } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import styles from './PairingHero.module.css';
import { describePairingHero, HERO_ICONS } from './PairingHero.utils';
import type { PairingStep } from './PairingSheet.types';

const DOTS = [0, 1, 2];

export default function PairingHero(props: { step: PairingStep }) {
  const hero = () => describePairingHero(props.step);
  const layer = (on: boolean) => `${styles.layer} ${on ? styles.on : ''}`;
  return (
    <span
      class={[
        styles.hero,
        styles[`hero--${hero().kind}`],
        styles[`hero--${hero().tone}`],
      ]
        .filter(Boolean)
        .join(' ')}
      aria-hidden="true"
    >
      <span class={styles.disc} />
      <For each={HERO_ICONS}>
        {(icon) => (
          <span class={`${layer(hero().icon === icon)} ${styles.glyph}`}>
            <Dynamic component={icon} />
          </span>
        )}
      </For>
      <svg
        class={`${layer(props.step === 'done')} ${styles.check}`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1" />
      </svg>
      <span
        class={`${layer(hero().kind === 'busy')} ${styles.link} ${props.step === 'syncing' ? styles['link--both'] : ''}`}
      >
        <span class={styles.device}>
          <Smartphone />
        </span>
        <span class={styles.track}>
          {DOTS.map((index) => (
            <span class={styles.pulse} style={{ '--_order': index }} />
          ))}
        </span>
        <span class={styles.device}>
          <Laptop />
        </span>
      </span>
    </span>
  );
}
