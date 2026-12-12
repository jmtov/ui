// Cuenta las ediciones del tema, para lo que mide el resultado.
import { createSignal } from 'solid-js';

const [version, setVersion] = createSignal(0);

export { version };

export const changed = () => setVersion((n) => n + 1);
