// Casos fijos del pie de una fila: nota o error junto al texto del valor, con
// textos cortos y largos, para ver cómo se reparten la línea.
import { Group, TextRow } from '../../../src';

const noop = () => {};

export default function FooterCases() {
  return (
    <div class="pg__card">
      <strong>Nota, error y texto del valor</strong>
      <Group title="Cortos">
        <TextRow
          label="Solo valor"
          value="1500"
          onInput={noop}
          valueText="$ 1.500,00"
        />
        <TextRow
          label="Nota"
          value="1500"
          onInput={noop}
          hint="Sin puntos"
          valueText="$ 1.500,00"
        />
        <TextRow
          label="Error"
          value="15x"
          onInput={noop}
          error="Monto no válido"
          valueText="$ 15,00"
        />
      </Group>
      <Group title="Largos">
        <TextRow
          label="Nota"
          value="2026-12-12"
          onInput={noop}
          hint="Elige el día del primer aviso; después se repite cada periodo"
          valueText="sábado, 12 de diciembre de 2026"
        />
        <TextRow
          label="Error"
          value="2026-12-12"
          onInput={noop}
          error="La fecha tiene que ser posterior a hoy y caer en un día hábil"
          valueText="sábado, 12 de diciembre de 2026"
        />
      </Group>
    </div>
  );
}
