# @enrique/ui

Componentes y tokens compartidos entre las apps (hoy `colaboradocs`, `salud`, `hogar`, `media` y `musica`; el resto migra según [PLAN.md](PLAN.md)). Solid + CSS Modules.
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

Con `side="right"` sale por la derecha (`--sheet-width`) y con `modal={false}` no pone velo ni frena la página; en esos dos casos la cabecera trae un botón para cerrar (`closeButton`).

`Sheet` es una superficie sin margen lateral: cada elemento de su contenido pone el suyo (`padding-inline: var(--gutter)`).

Montar `<TooltipHost />` una vez en `App` (lo usan `Button` e `IconButton` con `label`).

Botones: `Button` recibe los atributos nativos (`onClick`, `type` —por defecto `button`—, `disabled`, `aria-*`, `data-*`, `ref`) y `class`. Sus props propias: `variant` (`outline` por defecto, `solid`, `ghost`), `tone` (`default`, `accent`, `success`, `warning`, `danger`), `size` (`xs`, `sm`, `md` por defecto, `lg`), `icon` (un componente, no JSX), `pressed` (aria-pressed y aspecto activo), `label` (aria-label y tooltip), `href` (con `href` es un `<a>`; un clic normal llama `onClick` sin navegar, con modificadores lo deja al navegador) y `keepFocus` (no le quita el foco a un campo). `IconButton` recibe los nativos menos `children`, y `label` e `icon` obligatorios; `size` (`xxs`…`lg`, `sm` por defecto), `variant` (`ghost` por defecto, `filled`), `pressed`, `autoSize` y `class`.

## Qué hay

Cuál usar para cada cosa: [COMPONENTES.md](COMPONENTES.md).

- **Componentes:** Sheet, Button, Avatar (foto o iniciales), Chip (toggle), ConfirmDialog (`tone`: `danger` por defecto, o `default` para un botón normal), EmptyState (sin contenido todavía, con acción; la acción puede ser un enlace con `href`), Group (filas juntas en una tarjeta sin borde, separadas por 1px de página, con título y nota; `--group-line` pinta borde y líneas (transparente por defecto), `--group-radius` el redondeo; las filas se ajustan con `--field-row-height`, `--field-font-size`, `--field-label-width` y `--field-label-color`, y SegmentedControl con `--segmented-height` y `--segmented-radius`), GridItem (celda de grilla con arte, título y acciones), HelperText (nota o, con `tone="danger"`, error con icono; lo usan Group y FieldRow), IconButton, ListRow (fila con arte, título y subtítulo), Menu (botón «…» o con texto, que admite `variant`; opciones con grupos, descripción, marca y nota), NavBar (sin router: recibe los tabs, con su nombre bajo el ícono y un fondo que se desliza al activo), Tabs (segmentado de pocas opciones, con texto o solo ícono; con `children` es un selector de vistas, con el contenido debajo y el alto animado, y puede llevar su propio estado o ser controlado), ScreenHeader (título + volver + derecha, sticky con blur; un título que no cabe se desliza), SearchInput, SectionTitle (título de sección, con ícono y contador), SegmentedControl (pocas opciones, una elegida; en fila, SegmentedRow), Skeletons (`Skeleton`, `RowSkeleton`, `GridItemSkeleton`), StatusChip (lectura, con tonos), SwipeRow, TextRow (fila con etiqueta y campo de texto), Toast (`<Toast />` una vez en el layout y `showToast()` desde cualquier lado), TooltipHost.
- **FieldRow:** fila base con etiqueta y control (`as`: `label` por defecto, `fieldset` para grupos, `div` con varios controles, `button` con `onClick` para una fila que es una acción); `error` la muestra debajo, a todo el ancho; `labelFor` (solo con `div`) hace la etiqueta `<label for>`, `labelClass` le suma clase y `labelHidden` la oculta a lectores de pantalla; `hint` es una nota debajo (el `error` la reemplaza) y `stacked` pone la etiqueta arriba y el control a todo el ancho. Con `bleed`, el control (algo que se desplaza) llega hasta el borde derecho. `icon` va delante de la etiqueta. `valueText` (también en todas las `XRow`): texto bajo el control que dice qué significa lo elegido.
- **Controles y filas:** `X` es solo el control: sin etiqueta, error ni ayuda, y se usa fuera de una fila. `XRow` es `FieldRow` + `X`: solo conecta etiqueta, nota, error y accesibilidad (sin marcado ni CSS del control). El acomodo dentro de la fila (llenar el espacio, alinear a la derecha, llegar al borde para el difuminado) va en la carpeta de la fila; el control no depende de estar en una. Un control suelto recibe su nombre con `aria-label` o `aria-labelledby`; `id`, `aria-invalid` y `aria-describedby` van al elemento que interactúa.
- **FieldInput:** campo sin borde para una fila; atributos nativos al `<input>` y `class` que se suma.
- **TextRow:** `FieldRow` + `FieldInput` (`value`, `onInput(value)`, `selectOnFocus`, `error`, `hint`).
- **MoneyInput / MoneyRow:** dinero sin decimales, con los miles separados mientras se escribe (`value`, `onInput(value)` ya separado, `separator`; la fila acepta lo de TextRow).
- **PickerInput / PickerRow:** fecha u hora: se lee como texto y el selector nativo va encima, invisible.
- **Checkbox / CheckRow:** casilla (`tone`: `default` por omisión, que es el texto del tema; `accent`, `success`, `warning`, `danger`; `--checkbox-size`, `--checkbox-radius`, `--checkbox-color` y `--checkbox-mark` sobreescriben el tono). CheckRow: `checked`, `onChange(checked)`, `error`, `hint`. El error se despliega y usa `--field-error-font-size`.
- **Switch / SwitchRow:** interruptor con `role="switch"` y los mismos `tone`; `--switch-color`, `--switch-knob`, `--switch-width`, `--switch-height`. La bolita deja 2px por dentro del borde y sigue `--radius-pill`.
- **Slider / SliderRow:** deslizador nativo con textos en los extremos; con `showValue`, el valor a la derecha (`value` o `undefined` sin elegir, `onChange(n)`, `min` 0, `max` 10, `step` 1, `format`, `ends`; `--slider-row-color`).
- **ColorPicker / ColorRow:** muestras redondas, grupo de radios (`options` {`id`, `color`, `name`}, `value`, `onChange(id)`, `--color-picker-size`).
- **IconPicker / IconRow:** cuadrícula de botones con ícono (`options` {`id`, `icon`, `name`}, `value`, `onChange(id)`, `showNames` para la rejilla con nombre; `--icon-picker-min`, `--icon-picker-radius`).
- **SegmentedControl / SegmentedRow:** opciones pegadas, una elegida (`options` {`id`, `name`, `icon`?}, `value`, `onChange(id)`, `disabled`; `--segmented-height`, `--segmented-radius`).
- **Collapsible:** sección plegable (`title`, `icon`, `note`, `noteAlways`, `defaultOpen` u `open` + `onOpenChange`, `as`; con `inset`, el título se alinea con las pestañas de `PageTabs`, `--collapsible-inset`).
- **PageTabs:** pestañas de carpeta (`tabs` {`key`, `name`, `icon`?, `count`?}, `active`, `onSelect`, `roomy`; `--page-tabs-radius`, `--page-tab-inset`). No sabe de rutas.
- **TabContent:** el contenido de unas pestañas, deslizándose hacia el lado de la suya (`current`, `order`, `children(shown)`).
- **ChipGroup / ChipsRow:** selección múltiple con `Chip` en una línea que se desplaza (`options` {`id`, `name`, `icon`?}, `value: string[]`, `onChange(ids)`).
- **FileInput / FileRow:** botón que acepta archivos soltados, con el archivo elegido por nombre y tamaño (`file`, `onFile(File)`, `accept`, `zoneHint`, `dropLabel`, `buttonLabel`; `--file-picker-radius`). `FileInputFile` es el tipo del archivo. Con `variant="dropzone"` es una zona grande para arrastrar o tocar y, con archivo elegido, una tarjeta con «Cambiar archivo» (`hint`, `zoneTitle`, `changeLabel`, `reading`; `--file-zone-radius`; `data-part` `file-zone`, `file-zone-hint` y `file-chip`).
- **TextArea / TextAreaRow:** texto de varias líneas, alto según el contenido (`value`, `onInput(value)`); la fila alinea la etiqueta con la primera línea. `boxed`: caja con borde para texto libre fuera de una fila (`rows` es su alto mínimo).
- **ChoiceRow:** fila que muestra lo elegido y, al tocarla, llama a `onClick`: quien la usa abre su propia hoja o menú (`value`, `empty` para el placeholder, `leading`, `popup`, `error`, `hint`, `valueText`; `data-part="choice-row-value"`). `SelectRow` es esta fila con `SelectSheet`.
- **StickyFooter:** pie de una hoja con las acciones siempre a la vista: pegado abajo del cuerpo que se desplaza y suelto con el teclado abierto (`class` para la disposición; `--gutter-left`/`--gutter-right` si el margen es de dos valores).
- **SelectRow:** fila que muestra lo elegido (primeros títulos y «+N») y abre SelectSheet (`value`, `onChange(ids)`, `placeholder`, `maxShown`, `showLeading`, `error`, `sheet` con sus opciones).
- **SelectSheet:** hoja para `overlay.sheet(SelectSheet, props)` que resuelve con los ids elegidos (única o múltiple, `tap` o `confirm`; buscador con más de 5, grupos, «agregar» y editar o borrar por fila).
- **Row:** fila genérica con `leading`, título, descripción y `trailing`; sin acción es un `div`, con `onClick` un botón y con `href` un enlace. `meta` y `chevron` van dentro del área que se toca; `leadingBox` pone el ícono en una caja tenue. La letra sigue `--row-title-size` y `--row-subtitle-size`.
- **Capas:** `OverlayProvider` + `useOverlay()` (menús, confirmaciones, sheets).
- **Hooks:** `useDrag`, `useTap`, `usePill` (el fondo que se desliza hasta el activo), `useAnimatedHeight`, `useDebouncedValue`, `usePolling`, `useSlowLoading`, `useMediaQuery` (si una media query cumple; para decidir qué montar, no para estilos), `useElementSize` (ancho y alto vivos de un elemento).
- **Utilidades:** `relativeTime`, `errorMessage`, `mapWithConcurrency`.
- **Íconos:** la lib usa Lucide (`lucide-solid`, peer dependency), un import por ícono. `themes/dark.css` fija en 1.5 el grosor de Lucide y de Tabler.

## Subir de versión

Lo que se ve o se comporta distinto al subir. Sin alias de compatibilidad.

- **0.37.0:**
  - `Group` ya no trae borde ni líneas. Para conservarlas: `:root { --group-line: var(--line); }`.
  - `Row` escribe más pequeño (título `--font-size-sm`, descripción `--font-size-xs`) y junta más el ícono al texto. Para volver: `--row-title-size: var(--font-size-md); --row-subtitle-size: var(--font-size-sm);` (también los lee `ListRow`).
  - `Row` (y `ListRow`) toman un fondo al presionar.
  - `Row` suma `leadingBox`, `meta` y `chevron`. `PageIntro` cambia de aspecto (sin borde, ícono tenue, horizontal en pantallas anchas) y su `title` es opcional.
- **0.36.0:** llegan `PairingSheet`, `DeviceSheet`, `QrCode` y `QrScanner` (traen `jsqr` y `uqr`); `Dot` suma `tone="muted"` y `blink`.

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

**Trazos:** se elige por lo que rodea, no por cómo se ve (un tema puede darles el mismo valor).

| Variable | Para | Ejemplos |
|---|---|---|
| `--line` | lo que separa o contiene | divisores, tarjetas, filas, hojas, menús, barras, avisos, portadas |
| `--border` | el contorno de algo que se toca o se escribe | `Button`, `Chip`, `IconButton` relleno, `IconPicker`, `SearchInput` |

Con un tono (`danger`, `accent`…), el trazo toma el color del tono. `StatusChip` no se toca, pero usa `--border`: con `--line` casi no se vería.

### Dónde se declaran

Las globales, en `src/theme/tokens.ts` (valor, `step` y para qué sirve). `styles/tokens.css` se genera con `bun run tokens` y no se edita a mano; una prueba falla si no coinciden. Un componente puede declarar las suyas en `Nombre/Nombre.tokens.ts` (una prueba falla si una variable del CSS no está declarada); las que traen valor, como las duraciones, también van a `tokens.css`; quién usa cada variable se lee de su CSS.

### Niveles

Tres, de lo más general a lo más puntual:

1. **Roles** (toda la app). Forma: `--radius-action` (botones, chips, campo de búsqueda, ítems de menú), `--radius-menu`, `--radius-surface` (hojas inferiores, barra de navegación), `--radius-pill`. Espaciado: la escala `--space-1…7` (múltiplos de 0.25rem) más `--space-scale` para estirarla o comprimirla. Alto de lo que se toca: `--control-size-sm`, `-md` y `-lg`, que son `--control-ratio` (2.75) veces la letra de su tamaño; dos controles del mismo tamaño en la misma línea miden y escriben igual. Texto: `--font-size-base` es la unidad y cada `--font-size-*` es un múltiplo suyo; los chips e iconos escalan con ella. Movimiento: `--sheet-duration`, `--sheet-exit-ratio`, `--sheet-ease`, `--sheet-ease-exit`, `--menu-duration`.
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

`--space-scale` y `--font-size-base` se resuelven en `:root` (las escalas `--space-N` ya salen calculadas de ahí): cámbialas en `:root`, no en un contenedor. Los radios y las variables de componente sí funcionan en cualquier alcance.

Regla al escribir un componente: ningún `border-radius`, `padding`, `margin` ni `gap` con un número suelto; sale de la escala (`var(--space-N)`, o `calc(var(--space-1) * 1.5)` para un paso intermedio) y el radio de un rol (con su variable de componente si tiene sentido sobreescribirlo).

## Playground

```
bun install
bun run dev      # https://ui.casita.test (por dev-proxy) o http://localhost:4224
bun run visual   # qué estilos cambiaron contra HEAD (o `bun run visual <ref>`)
```

Compila directo desde `src/` (no pasa por `node_modules` de ninguna app, así que no hay caché de Vite que engañe ni hace falta publicar un tag para probar). Siete pestañas en `playground/scenarios/`: página ejemplo (una pantalla con todos los componentes), formulario (un formulario validado con todos los campos, más sus casos límite), controles (botones, chips, barra, tabs y cada control fuera de su fila), filas, piezas (avatar, vacíos, huesos, avisos, encabezado) capas (hojas, selectores, menús y confirmaciones) y emparejar (la hoja de agregar dispositivo, paso a paso, y el renglón de cada estado). Cada cosa se muestra una sola vez. El botón flotante «Tema…» abre una hoja con los presets (ui, colaboradocs claro u oscuro; también con `?tema=`), cada variable editable y la marca de las que la lib no usa; sirve para tunear en vivo la forma (radios, texto, espaciado, o cualquier variable por nombre, para probar el override de un componente), el movimiento (duración y curvas), un preset «Cuadrado», cámara lenta y simular «reducir movimiento». Cuando un comportamiento tenga un caso nuevo (algo que falló en una app), súmalo como escenario. No se publica (`files` solo incluye `src`).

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
