// Una curva de movimiento como cuatro números: los de `cubic-bezier`.

export type Points = [number, number, number, number];

/** Las palabras de CSS y lo que valen. */
export const PRESETS: Record<string, Points> = {
  linear: [0, 0, 1, 1],
  ease: [0.25, 0.1, 0.25, 1],
  'ease-in': [0.42, 0, 1, 1],
  'ease-out': [0, 0, 0.58, 1],
  'ease-in-out': [0.42, 0, 0.58, 1],
};

const BEZIER = /^cubic-bezier\(([^)]*)\)$/;

/** `null` si no es una curva (`steps()`, una variable…). */
export function parseEase(value: string): Points | null {
  const text = value.trim();
  if (Object.hasOwn(PRESETS, text)) return PRESETS[text];
  const parts = text.match(BEZIER)?.[1].split(',').map(Number);
  if (parts?.length !== 4 || parts.some(Number.isNaN)) return null;
  return parts as Points;
}

export const composeEase = (points: Points) =>
  `cubic-bezier(${points.join(', ')})`;

/** El trazo de la curva en un cuadro de 0 a 100, con el origen abajo. */
export function easePath([x1, y1, x2, y2]: Points): string {
  const at = (x: number, y: number) => `${x * 100} ${100 - y * 100}`;
  return `M ${at(0, 0)} C ${at(x1, y1)}, ${at(x2, y2)}, ${at(1, 1)}`;
}
