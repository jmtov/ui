// Lo que la fila le dice a su control: cómo se llama y qué texto lo describe
// (error o nota, y el texto del valor). Así un lector de pantalla los anuncia
// aparte, en vez de meterlos en el nombre del campo.
import { createContext, useContext } from 'solid-js';

export interface FieldA11y {
  /** Solo si la fila entera es la etiqueta del control. */
  labelledBy: () => string | undefined;
  describedBy: () => string | undefined;
  /** La etiqueta, para quien arma su nombre con ella y su propio texto. */
  labelId: string;
}

export const FieldContext = createContext<FieldA11y>();

interface Own {
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
}

/** Los atributos para el control, sumados a los que ya traiga. */
export function useFieldA11y(own: Own) {
  const field = useContext(FieldContext);
  return {
    get 'aria-labelledby'() {
      if (own['aria-labelledby']) return own['aria-labelledby'];
      return own['aria-label'] ? undefined : field?.labelledBy();
    },
    get 'aria-describedby'() {
      const ids = [own['aria-describedby'], field?.describedBy()];
      return ids.filter(Boolean).join(' ') || undefined;
    },
  };
}
