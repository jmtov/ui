// El selector de color del navegador solo entiende #rrggbb.

const channel = (n: number) => n.toString(16).padStart(2, '0');

/** Cualquier color CSS (también con var() o color-mix) como #rrggbb, sin alfa. */
export function toHex(value: string): string {
  const probe = document.createElement('span');
  probe.style.color = value;
  document.body.append(probe);
  const computed = getComputedStyle(probe).color;
  probe.remove();
  const context = document.createElement('canvas').getContext('2d');
  if (!context) return '#000000';
  context.fillStyle = computed;
  context.fillRect(0, 0, 1, 1);
  const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
  return `#${channel(r)}${channel(g)}${channel(b)}`;
}
