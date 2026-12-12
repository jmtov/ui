import type { MenuPlacement } from './MenuLayerView.types';

export interface PlaceMenuInput {
  anchorTop: number;
  anchorBottom: number;
  viewportHeight: number;
  // alto natural del menú, sin tope
  menuHeight: number;
  // separación con el botón
  gap: number;
}

// Debajo del botón si cabe; si no, encima si cabe; si no cabe en ninguno, el
// lado con más espacio, con el alto que da ese lado.
export function placeMenu(input: PlaceMenuInput): MenuPlacement {
  const below = Math.max(
    0,
    input.viewportHeight - input.anchorBottom - input.gap,
  );
  const above = Math.max(0, input.anchorTop - input.gap);
  if (input.menuHeight <= below) return { side: 'bottom', maxHeight: below };
  if (input.menuHeight <= above) return { side: 'top', maxHeight: above };
  return below >= above
    ? { side: 'bottom', maxHeight: below }
    : { side: 'top', maxHeight: above };
}

// Una opción con `checked` se anuncia como botón de estado; sin él, no.
export function ariaPressed(
  checked: boolean | undefined,
): 'true' | 'false' | undefined {
  if (checked === undefined) return undefined;
  return checked ? 'true' : 'false';
}
