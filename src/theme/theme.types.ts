export type Unit = 'rem' | 'px' | 'em' | '%' | 'ms' | 's' | '';

export type VarName = `--${string}`;

/** Cómo se calcula una variable. La hoja del tema elige el control por `kind`. */
export type Value =
  | { kind: 'amount'; amount: number; unit: Unit }
  | { kind: 'ref'; base: VarName }
  /** `base` por un número o por otra variable. */
  | { kind: 'times'; base: VarName; factor: number | VarName }
  /** Una medida fija por un factor de toda la app. */
  | { kind: 'scaled'; amount: number; unit: Unit; base: VarName }
  /** El color, con ese porcentaje de sí mismo y el resto transparente. */
  | { kind: 'fade'; color: VarName; percent: number }
  | {
      kind: 'mix';
      color: VarName;
      percent: number;
      into: VarName | 'transparent';
    }
  /** Tal cual: curvas, sombras y cuentas raras. */
  | { kind: 'raw'; css: string }
  /** La pone el tema de la app: no se genera. */
  | { kind: 'palette' };

export interface Token {
  value: Value;
  /** Para qué sirve. */
  use?: string;
  /** De cuánto en cuánto se sube al editarla (lo numérico). */
  step?: number;
  /** El valor con «reducir movimiento». */
  reduced?: Value;
}

export interface Section {
  title: string;
  note?: string;
  tokens: Record<VarName, Token>;
}

/** Una variable propia de un componente. */
export interface OwnToken {
  use: string;
  unit?: Unit;
  step?: number;
  /**
   * Con valor, va a `tokens.css` (`:root`): así la puede leer el JS y cambiar la
   * app en un solo lugar. Sin él, el valor por defecto está en su CSS.
   */
  value?: Value;
  /** El valor con «reducir movimiento». */
  reduced?: Value;
}

export interface ComponentTokens {
  component: string;
  tokens: Record<VarName, OwnToken>;
}
