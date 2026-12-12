// Dibuja el toast global (ver Toast.store). Va como `popover`: los sheets están
// en la capa superior del navegador y, fuera de ella, un toast quedaría
// escondido debajo. Cada aviso nuevo se vuelve a mostrar para quedar encima de
// lo último que se abrió.

import { createEffect } from 'solid-js';
import FollowTopSheet from '../../../topSheet/FollowTopSheet';
import styles from './Toast.module.css';
import { toast } from './Toast.store';

export default function Toast() {
  let el: HTMLDivElement | undefined;

  createEffect(() => {
    const current = toast();
    if (!el) return;
    const open = el.matches(':popover-open');
    if (open) el.hidePopover();
    if (current) el.showPopover();
  });

  return (
    <FollowTopSheet>
      {/* Lo que anuncia el lector de pantalla. Está siempre: un popover cerrado
          no existe para él, y el texto que llega al abrirlo puede perderse. */}
      <div class={styles.announcer} role="status" aria-live="polite">
        {toast()?.text}
      </div>
      <div
        ref={el}
        popover="manual"
        class={styles.toast}
        classList={{ [styles['toast--error']]: toast()?.tone === 'error' }}
        aria-hidden="true"
      >
        {toast()?.text}
      </div>
    </FollowTopSheet>
  );
}
