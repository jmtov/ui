# @enrique/ui

Componentes y tokens compartidos entre `finanzas`, `ha-pwa` y `media`. Solid + CSS Modules.
Se consume como **fuente** (sin build): la app que lo instala lo compila con su Vite.

## Usar

```
# package.json de la app
"@enrique/ui": "github:<usuario>/ui#v0.1.0"   # o "file:../ui" mientras se desarrolla
```

```ts
import '@enrique/ui/tokens.css'; // una vez, en el entry
import '@enrique/ui/themes/dark.css'; // solo si la app usa el tema oscuro
import { Button, Sheet } from '@enrique/ui';
```

La app ajusta una pieza desde su CSS por `data-part` (`[data-part='screen-header']`, `[data-part='screen-header-content']`), sin envolver el componente para pasarle clases.

`Sheet` es una superficie sin margen lateral: cada elemento de su contenido pone el suyo (`padding-inline: var(--gutter)`).

Montar `<TooltipHost />` una vez en `App` (lo usan `Button` e `IconButton` con `label`).

Botones: `Button` recibe los atributos nativos (`onClick`, `type` —por defecto `button`—, `disabled`, `aria-*`, `data-*`, `ref`) y `class`. Sus props propias: `variant` (`outline` por defecto, `solid`, `ghost`), `tone` (`default`, `accent`, `success`, `warning`, `danger`), `size` (`xs`, `sm`, `md` por defecto, `lg`), `icon` (un componente, no JSX), `pressed` (aria-pressed y aspecto activo), `label` (aria-label y tooltip), `href` (con `href` es un `<a>`; un clic normal llama `onClick` sin navegar, con modificadores lo deja al navegador) y `keepFocus` (no le quita el foco a un campo). `IconButton` recibe los nativos menos `children`, y `label` e `icon` obligatorios; `size` (`xxs`…`lg`, `sm` por defecto), `variant` (`ghost` por defecto, `filled`), `pressed`, `autoSize` y `class`.

## Qué hay

- **Componentes:** Sheet, Button, Avatar (foto o iniciales), Chip (toggle), ConfirmDialog (`tone`: `danger` por defecto, o `default` para un botón normal), EmptyState (sin contenido todavía, con acción; la acción puede ser un enlace con `href`), Group (filas juntas en una tarjeta, con título y nota; `--group-line` es el color del borde y de las líneas, `--group-radius` el redondeo; las filas se ajustan con `--field-row-height`, `--field-font-size`, `--field-label-width` y `--field-label-color`, y SegmentedControl con `--segmented-height` y `--segmented-radius`), GridItem (celda de grilla con arte, título y acciones), HelperText (nota o, con `tone="danger"`, error con icono; lo usan Group y FieldRow), IconButton, ListRow (fila con arte, título y subtítulo), Menu (botón «…» o con texto; opciones con grupos, descripción, marca y nota), NavBar (sin router: recibe los tabs, con su nombre bajo el ícono y un fondo que se desliza al activo), Tabs (segmentado de pocas opciones, con texto o solo ícono; con `children` es un selector de vistas, con el contenido debajo y el alto animado, y puede llevar su propio estado o ser controlado), ScreenHeader (título + volver + derecha, sticky con blur), SearchInput, SectionTitle (título de sección, con ícono y contador), SegmentedControl (fila con etiqueta y pocas opciones, una elegida), Skeletons (`Skeleton`, `RowSkeleton`, `GridItemSkeleton`), StatusChip (lectura, con tonos), SwipeRow, TextRow (fila con etiqueta y campo de texto), Toast (`<Toast />` una vez en el layout y `showToast()` desde cualquier lado), TooltipHost.
- **FieldRow:** fila base con etiqueta y control (`as`: `label` por defecto, `fieldset` para grupos, `div` con varios controles, `button` con `onClick` para una fila que es una acción); `error` la muestra debajo, a todo el ancho; `labelFor` (solo con `div`) hace la etiqueta `<label for>`, `labelClass` le suma clase y `labelHidden` la oculta a lectores de pantalla; `hint` es una nota debajo (el `error` la reemplaza) y `stacked` pone la etiqueta arriba y el control a todo el ancho.
- **FieldInput:** campo sin borde para una fila; atributos nativos al `<input>` y `class` que se suma.
- **PickerRow:** fecha u hora en una fila: se lee como texto y el selector nativo va encima, invisible.
- **Checkbox:** casilla con `--checkbox-size`, `--checkbox-radius`, `--checkbox-color` y `--checkbox-mark`. El error de una fila se despliega y usa `--field-error-font-size`.
- **CheckRow:** fila con casilla a la derecha (atributos nativos a la casilla; `checked`, `onChange(checked)`, `error`, `hint`).
- **SwitchRow:** como CheckRow con interruptor (`role="switch"`; `--switch-color`, `--switch-width`, `--switch-height`).
- **ColorPicker:** muestras redondas en una fila con scroll; grupo de radios (`options` {`id`, `color`, `name`}, `value`, `onChange(id)`, `--color-picker-size`).
- **IconPicker:** cuadrícula de botones con ícono (`options` {`id`, `icon`, `name`}, `value`, `onChange(id)`, `showNames` para la rejilla con nombre; `--icon-picker-min`, `--icon-picker-radius`).
- **ChipsRow:** selección múltiple con `Chip` que salta de renglón (`options` {`id`, `name`, `icon`?}, `value: string[]`, `onChange(ids)`).
- **SliderRow:** deslizador nativo con el valor a la derecha (`value` o `undefined` sin elegir, `onChange(n)`, `min` 0, `max` 10, `step` 1, `format`, `ends`; `--slider-row-color`).
- **FilePicker:** fila con botón que acepta archivos soltados, con el archivo elegido por nombre y tamaño (`file`, `onFile(File)`, `accept`, `zoneHint`, `dropLabel`, `buttonLabel`; `--file-picker-radius`).
- **SelectRow:** fila que muestra lo elegido (primeros títulos y «+N») y abre SelectSheet (`value`, `onChange(ids)`, `placeholder`, `maxShown`, `showLeading`, `error`, `sheet` con sus opciones).
- **SelectSheet:** hoja para `overlay.sheet(SelectSheet, props)` que resuelve con los ids elegidos (única o múltiple, `tap` o `confirm`; buscador con más de 5, grupos, «agregar» y editar o borrar por fila).
- **TextAreaRow:** fila con texto de varias líneas: alto según el contenido, etiqueta alineada con la primera línea, `error` y atributos nativos al textarea.
- **Row:** fila genérica con `leading`, título, descripción y `trailing`; sin acción es un `div`, con `onClick` un botón y con `href` un enlace.
- **Capas:** `OverlayProvider` + `useOverlay()` (menús, confirmaciones, sheets).
- **Hooks:** `useDrag`, `useTap`, `usePill` (el fondo que se desliza hasta el activo), `useAnimatedHeight`, `useDebouncedValue`, `usePolling`, `useSlowLoading`.
- **Utilidades:** `relativeTime`, `errorMessage`, `mapWithConcurrency`.
- **Íconos:** la lib usa Lucide (`lucide-solid`, peer dependency), un import por ícono. `themes/dark.css` fija en 1.5 el grosor de Lucide y de Tabler.

## Tema

La lib no trae paleta. `tokens.css` tiene forma, escalas, movimiento y derivados; la paleta (`--bg`, `--fg`, `--accent`, `--on-accent`, `--success`, `--warning`, `--danger`, `--on-danger`) la pone la app o `themes/dark.css`. Cualquier variable se cambia en el `:root` de la app, sin capa.

### Orden de capas

Todo el CSS de la lib va en `@layer ui`, debajo de `@layer reset`: `reset < ui < CSS de la app sin capa`. Lo de la app gana sin pelear especificidad, **también sus resets**: un `button { font: inherit; color: inherit }` suelto rompe los botones de la lib. Van así:

```css
@layer reset {
  body { box-sizing: border-box; }
  *, *::before, *::after { box-sizing: inherit; }
  button, input, textarea { font: inherit; color: inherit; }
}
```

### Niveles

Tres, de lo más general a lo más puntual:

1. **Roles** (toda la app). Forma: `--radius-action` (botones, chips, campo de búsqueda, ítems de menú), `--radius-menu`, `--radius-surface` (hojas inferiores, barra de navegación), `--radius-pill`. Espaciado: la escala `--space-1…7` (múltiplos de 0.25rem) más `--space-scale` para estirarla o comprimirla. Texto: `--font-size-*` y `--text-scale`. Movimiento: `--sheet-duration`, `--sheet-exit-ratio`, `--sheet-ease`, `--sheet-ease-exit`, `--menu-duration`.
2. **Variable de un componente** (solo ese): cada uno lee `var(--<componente>-<propiedad>, <rol>)`, así que basta definirla para salirse del rol sin tocar el resto.
3. **Un alcance concreto**: las variables heredan, así que se pueden poner en cualquier contenedor (`<div style="--button-radius: 0">`).

```css
@import "@enrique/ui/tokens.css";

/* app con todo cuadrado */
:root { --radius-action: 0; --radius-menu: 0; --radius-surface: 0; }

/* app redonda salvo los botones de texto de la barra */
.toolbar { --button-radius: 0.5rem; }
```

Variables por componente: `--button-radius`, `--button-padding-x`, `--button-padding-y` (`md` y `lg`), `--icon-button-radius`, `--chip-radius`, `--status-chip-radius`, `--search-radius`, `--menu-radius`, `--menu-item-radius`, `--menu-padding`, `--sheet-radius`, `--sheet-icon-radius`, `--sheet-close-radius`, `--navbar-radius`, `--navbar-pill-grow`, `--navbar-font-size`, `--tabs-radius`, `--snackbar-radius`, `--snackbar-width`, `--toast-radius`, `--tooltip-radius`. Filas y grillas: `--row-art-size`, `--row-min-height`, `--row-padding-y`, `--row-border`, `--row-title-size`, `--row-subtitle-size`, `--row-pad-x` (en el skeleton).

`--space-scale` y `--text-scale` se resuelven en `:root` (las escalas `--space-N` ya salen calculadas de ahí): cámbialas en `:root`, no en un contenedor. Los radios y las variables de componente sí funcionan en cualquier alcance.

Regla al escribir un componente: ningún `border-radius`, `padding`, `margin` ni `gap` con un número suelto; sale de la escala (`var(--space-N)`, o `calc(var(--space-1) * 1.5)` para un paso intermedio) y el radio de un rol (con su variable de componente si tiene sentido sobreescribirlo).

## Playground

```
bun install
bun run dev      # https://ui.casita.test (por dev-proxy) o http://localhost:4224
bun run visual   # qué estilos cambiaron contra HEAD (o `bun run visual <ref>`)
```

Compila directo desde `src/` (no pasa por `node_modules` de ninguna app, así que no hay caché de Vite que engañe ni hace falta publicar un tag para probar). Una página por familia en `playground/scenarios/`: componentes (todos los botones, chips, campo, barra, encabezado y fila deslizable, para ver el efecto del tema), sheets (simple, pantalla completa, con campo, contenido que se vacía al cerrar, montado solo mientras está abierto, anidado, abrir/cerrar rápido, `overlay.sheet`), menús y confirmaciones. Arriba, «Tema…» abre una hoja con los presets (ui, colaboradocs claro u oscuro; también con `?tema=`), cada variable editable y la marca de las que la lib no usa; sirve para tunear en vivo la forma (radios, texto, espaciado, o cualquier variable por nombre, para probar el override de un componente), el movimiento (duración y curvas), un preset «Cuadrado», cámara lenta y simular «reducir movimiento». Cuando un comportamiento tenga un caso nuevo (algo que falló en una app), súmalo como escenario. No se publica (`files` solo incluye `src`).

## Reglas

- Tokens y qué variable va en cada cosa: [`DESIGN.md`](DESIGN.md).
- `package.json` lleva la condición `solid` en `exports`: es lo que le avisa a `vite-plugin-solid` que este paquete trae JSX para compilar con Solid (sin eso, el dev server lo trata como React y falla con «React is not defined»).
- `bun test` compila el JSX en modo servidor (`test/preload.ts`). Todo componente nuevo se suma a `src/ssr.test.tsx` (la prueba falla si falta): en servidor no se toca el DOM.
- Toda hoja CSS empieza con la declaración del orden de capas y va en `@layer ui.*` (lo comprueba `src/styles/layers.test.ts`).
- Lo que solo pasa en un navegador (hojas, capas, foco) va en `test/browser`: `bun run test:browser`, o con `BROWSER_ENGINE=webkit`.
- Imports **relativos** dentro del paquete (nada de `@/`: chocaría con el alias de la app).
- Un componente entra acá si lo usan dos o más apps. Nada de dominio (finanzas, media).
- Cambio visual → tag nuevo → bump en cada app.

## Chequeos

```
bun run lint && bun run typecheck && bun run test
```

## Licencia

[AGPL-3.0-or-later](LICENSE), igual que finanzas.
