/**
 * Una duración de `:root` en ms, ya calculada: la variable puede ser una cuenta
 * (`calc(var(--duration-slow) * 1.6)`), que leída tal cual no es un número.
 */
export function durationMs(name: string, fallback: number): number {
  const root = document.documentElement;
  if (!getComputedStyle(root).getPropertyValue(name).trim()) return fallback;
  const probe = root.appendChild(document.createElement('div'));
  probe.style.transitionDuration = `var(${name})`;
  const value = getComputedStyle(probe).transitionDuration;
  probe.remove();
  const amount = Number.parseFloat(value);
  if (!Number.isFinite(amount)) return fallback;
  return value.endsWith('ms') ? amount : amount * 1000;
}
