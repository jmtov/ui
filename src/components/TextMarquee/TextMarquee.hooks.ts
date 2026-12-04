// Sincroniza varios TextMarquee: todos arrancan a la vez, cada uno a su
// velocidad, y la pausa y la vuelta siguiente empiezan cuando termina el último.
// Sin esto cada texto reinicia por su cuenta (según su largo) y se desfasan.
import { onCleanup } from 'solid-js';
import { TEXT_MARQUEE_LOOP_DELAY_MS } from './TextMarquee.constants';

export type MarqueeMember = {
  start: () => void;
  stop: () => void;
};

export type MarqueeGroup = ReturnType<typeof createMarqueeGroup>;

export function createMarqueeGroup() {
  // los que se están moviendo (solo los que no caben en su contenedor)
  const members = new Set<MarqueeMember>();
  // los que aún no terminaron la vuelta en curso
  const pending = new Set<MarqueeMember>();
  let running = false;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const startCycle = () => {
    timer = undefined;
    if (members.size === 0) return;
    running = true;
    for (const member of members) {
      pending.add(member);
      member.start();
    }
  };
  const scheduleCycle = () => {
    clearTimeout(timer);
    timer = setTimeout(startCycle, TEXT_MARQUEE_LOOP_DELAY_MS);
  };
  // Terminó la vuelta de todos: vuelven al inicio y esperan juntos.
  const endCycle = () => {
    running = false;
    for (const member of members) member.stop();
    scheduleCycle();
  };

  onCleanup(() => clearTimeout(timer));

  return {
    /** Entra a la vuelta siguiente (o a la primera, si no hay ninguna en curso). */
    register(member: MarqueeMember) {
      members.add(member);
      if (!running && timer === undefined) scheduleCycle();
    },
    unregister(member: MarqueeMember) {
      member.stop();
      members.delete(member);
      pending.delete(member);
      if (members.size === 0) {
        clearTimeout(timer);
        timer = undefined;
        running = false;
      } else if (running && pending.size === 0) endCycle();
    },
    /** Este miembro terminó su vuelta. */
    done(member: MarqueeMember) {
      pending.delete(member);
      if (running && pending.size === 0) endCycle();
    },
  };
}
