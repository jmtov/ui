// Cuánto hay que scrollear para que el header sticky muestre su fondo.
export const SCROLLED_THRESHOLD_PX = 10;

// Capas de blur del desvanecido (`fade`): la capa `n` desenfoca `n` pasos y
// llega menos abajo. El CSS recibe `--layers` y `--layer` desde aquí.
export const BLUR_LAYER_COUNT = 10;
export const BLUR_LAYERS = Array.from(
  { length: BLUR_LAYER_COUNT },
  (_, index) => index + 1,
);
