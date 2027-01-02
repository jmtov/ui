// El cuerpo de la hoja. Al cambiar de paso su altura se acomoda en vez de saltar.
import { createSignal, type JSX } from 'solid-js';
import { useAnimatedHeight } from '../../../hooks/useAnimatedHeight/useAnimatedHeight';
import styles from './PairingSheet.module.css';

export default function PairingBody(props: { children: JSX.Element }) {
  const [frame, setFrame] = createSignal<HTMLElement>();
  useAnimatedHeight(frame);
  return (
    <div class={styles.frame} ref={setFrame}>
      <div class={styles.body} data-part="pairing-sheet">
        {props.children}
      </div>
    </div>
  );
}
