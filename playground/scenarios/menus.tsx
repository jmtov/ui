import Copy from 'lucide-solid/icons/copy';
import Ellipsis from 'lucide-solid/icons/ellipsis';
import Trash from 'lucide-solid/icons/trash';
import { createSignal } from 'solid-js';
import { Button, Menu, useOverlay } from '../../src';
import { logLine } from '../log';

export default function Menus() {
  const overlay = useOverlay();
  const [counter, setCounter] = createSignal(0);
  const [orden, setOrden] = createSignal('nombre');
  let anchor!: HTMLDivElement;
  return (
    <div class="pg__long">
      <div class="pg__card">
        <strong>Menu (botón de ícono)</strong>
        <p class="pg__muted">
          Fade + escala desde la esquina del botón. Mira la duración con el
          control de arriba (Menú). Cerca del borde de abajo, o con poco
          espacio, se pone encima y se desplaza.
        </p>
        <div class="pg__row">
          <Menu
            label="Opciones"
            items={[
              {
                label: 'Agregar a favoritos',
                onSelect: () => logLine('favorito'),
              },
              { label: 'Compartir', onSelect: () => logLine('compartir') },
              {
                label: 'Eliminar',
                tone: 'danger',
                icon: Trash,
                onSelect: () => logLine('eliminar'),
              },
            ]}
          />
        </div>
      </div>

      <div class="pg__card">
        <strong>Menu con grupos, nota, descripción y marca</strong>
        <p class="pg__muted">
          Línea entre grupos; el encabezado de grupo es opcional. La nota va al
          pie y no se elige. «Checked» se anuncia con aria-pressed.
        </p>
        <div class="pg__row">
          <Menu
            label="Ver"
            note="Se guarda en este dispositivo"
            groups={[
              {
                label: 'Orden',
                items: [
                  {
                    label: 'Por nombre',
                    checked: orden() === 'nombre',
                    onSelect: () => setOrden('nombre'),
                  },
                  {
                    label: 'Por fecha',
                    description: 'Las más nuevas primero',
                    checked: orden() === 'fecha',
                    onSelect: () => setOrden('fecha'),
                  },
                ],
              },
              {
                items: [
                  {
                    label: 'Duplicar',
                    icon: Copy,
                    onSelect: () => logLine('duplicar'),
                  },
                  {
                    label: 'Bloqueada',
                    disabled: true,
                    onSelect: () => {},
                  },
                ],
              },
            ]}
          />
          <span class="pg__muted">Orden: {orden()}</span>
        </div>
      </div>

      <div class="pg__card">
        <strong>Menu con texto en el botón</strong>
        <p class="pg__muted">
          El texto va en el botón; `label` queda como aria-label.
        </p>
        <div class="pg__row">
          <Menu
            label="Opciones de la lista"
            trigger={{ label: 'Ordenar', icon: Ellipsis }}
            items={[
              { label: 'A-Z', onSelect: () => logLine('A-Z') },
              { label: 'Z-A', onSelect: () => logLine('Z-A') },
            ]}
          />
        </div>
      </div>

      <div class="pg__card">
        <strong>overlay.menu (anclado a un elemento)</strong>
        <p class="pg__muted">
          Las opciones son un getter: el contador cambia con el menú abierto.
        </p>
        <div class="pg__row" ref={anchor}>
          <Button
            icon={Ellipsis}
            onClick={() =>
              overlay.menu(anchor, () => ({
                groups: [
                  {
                    items: [
                      {
                        label: `Sumar (van ${counter()})`,
                        onSelect: () => setCounter(counter() + 1),
                      },
                      {
                        label: 'Opción deshabilitada',
                        disabled: true,
                        onSelect: () => {},
                      },
                    ],
                  },
                ],
              }))
            }
          >
            Menú
          </Button>
        </div>
      </div>
    </div>
  );
}
