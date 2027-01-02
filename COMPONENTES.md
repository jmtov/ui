# Qué usar para cada cosa

**Antes de escribir un componente, un estilo o un control en una app que usa `@enrique/ui`, búscalo aquí.** Casi todo lo que hace falta ya existe, con accesibilidad, teclado, iPhone y temas resueltos. El detalle de cada prop está en `src/components/<grupo>/<Nombre>/<Nombre>.types.ts`; los tokens, en `README.md`.

## Si no está

1. ¿Se arma juntando piezas que ya están? Hazlo así, en la app.
2. ¿Es la misma pieza con otro aspecto? Es tema: variables CSS o `[data-part='…']`, sin envolver el componente.
3. ¿Le falta una prop o una variante? Se agrega en `ui`, no se copia a la app.
4. ¿De verdad es nueva? Pregunta antes de crearla. Si la usarían dos apps, va en `ui`.

## Acciones

| Necesito | Uso | No confundir con |
|---|---|---|
| Un botón con texto (o enlace con aspecto de botón) | `Button` (`href` lo vuelve `<a>`) | — |
| Un botón de solo ícono | `IconButton` (`label` obligatorio; trae tooltip, que con `tooltip` puede decir más que el nombre; `keepFocus` si no debe quitarle el foco a un editor) | `Button` con un SVG suelto |
| Varias acciones tras un «…» | `Menu` (o `useOverlay().menu`) | un popover propio |
| Confirmar algo destructivo | `useOverlay().confirm({ action })` (dibuja `ConfirmDialog`; no se monta a mano) | `window.confirm` o un modal propio |
| Borrar deslizando una fila | `SwipeRow` (además, deja la misma acción en un botón o menú) | gestos a mano |

## Elegir entre opciones

| Necesito | Uso | No confundir con |
|---|---|---|
| Cambiar **lo que se ve** | `Tabs` (pocas, en una barra) o `PageTabs` (pestañas de carpeta, para secciones de una página; con `href` son enlaces); contenido animado con `TabContent` | `SegmentedControl` |
| Elegir **un valor** en un formulario, pocas opciones | `SegmentedRow` (`SegmentedControl` suelto) | `Tabs` |
| Prender y apagar varias, independientes | `ChipsRow` (`ChipGroup`; una sola: `Chip`) | checkboxes en fila |
| Elegir de una lista larga, o crear/editar opciones | `SelectRow` (abre `SelectSheet`) | un `<select>` |
| Una fila que muestra lo elegido y abre **tu** hoja o menú | `ChoiceRow` (`value` + `onClick`; `SelectRow` es `ChoiceRow` con `SelectSheet`) | una fila `button` armada a mano |
| Sí o no, con efecto inmediato | `SwitchRow` (`Switch`) | un checkbox |
| Marcar en una lista o aceptar algo | `CheckRow` (`Checkbox`) | un switch |
| Un color / un ícono | `ColorRow` / `IconRow` (`ColorPicker` / `IconPicker`) | cuadrículas propias |
| Un nivel entre dos extremos | `SliderRow` (`Slider`) | `<input type="range">` suelto |

## Emparejar dispositivos

Solo pintan: la conexión y el flujo son de `@enrique/offline-kit` (`createPeerStore`, `createPairingFlow`).

| Necesito | Uso |
|---|---|
| La hoja «Agregar dispositivo», paso a paso | `PairingSheet` (`flow` y `appName`) |
| Estado, fechas y «Olvidar» de un emparejado | `DeviceSheet` |
| Su renglón en Ajustes | `Row` con `<Dot {...deviceDot(status)} />` y `describeDeviceStatus` |
| Mostrar o leer un código QR suelto | `QrCode` / `QrScanner` |

## Formularios

`X` es solo el control; `XRow` es la fila con etiqueta, nota, error y accesibilidad. **Dentro de un formulario, siempre `XRow` dentro de `Group`.** El error va en `error`, la ayuda en `hint` (o al pie de `Group`); no se dibujan aparte.

| Campo | Fila |
|---|---|
| Texto de una línea | `TextRow` |
| Dinero sin decimales (separa los miles al escribir) | `MoneyRow` (`MoneyInput` suelto) |
| Texto largo | `TextAreaRow` (`TextArea` suelto; texto libre fuera de una fila, `TextArea boxed`) |
| Fecha u hora | `PickerRow` (`PickerInput` suelto) |
| Archivo | `FileRow` (`FileInput` suelto; `variant="dropzone"` para la zona grande de arrastrar) |
| Buscar | `SearchInput` (no es una fila) |
| Otro control | `FieldRow` + el control (`FieldInput` para un input suelto) |

`HelperText` es la nota o el error fuera de una fila.

## Listas y contenido

| Necesito | Uso |
|---|---|
| Tarjeta que junta filas, con título y nota | `Group` (`actions` = botones a la derecha del título) |
| Sección con título y acciones y contenido libre, sin tarjeta | `Group bare` (`as` = nivel del título, h3 por defecto; se anida) |
| Fila con ícono, título, descripción y algo al final | `Row` |
| Fila con imagen cuadrada (portada, miniatura) | `ListRow` |
| Grilla de portadas | `ItemGrid` + `GridItem` |
| Título de una sección | `SectionTitle` (`actions` = botones a la derecha; `IconButton` `size="xs"`, o `Button` `size="sm"`); si se pliega, `Collapsible` (`aside` para lo que va a la derecha) |
| Fila de título + acciones (interno de `SectionTitle` y `Group`; no se usa suelto) | `TitleBar` |
| Avisar, en la esquina de un botón, de que dentro hay algo por ver | `AttentionDot` (`show`; el botón va dentro; compone un `Dot` con `ping`) |
| Punto de estado suelto (pendiente, con problemas, conectado) | `Dot` (`tone`, `size`, `ping` = silueta que se desvanece, `ring` = aro fijo; `tooltip` = el tooltip de la lib; decorativo salvo con `label` o `tooltip`) |
| Respetar el área segura del teléfono (notch, barra de estado, indicador de inicio) en un contenedor | `SafeArea` (`edges` = lados con padding; usa los tokens `--safe-top/right/bottom/left`, que también sirven sueltos en CSS) |
| Estado de algo (solo lectura) | `StatusChip` (si se toca, es `Chip`) |
| Persona | `Avatar` |
| Nada que mostrar | `EmptyState` |
| Presentar una página de ajustes | `PageIntro` |
| Cargando | `RowSkeleton`, `GridItemSkeleton`, `Skeleton`; con `useSlowLoading` |
| Texto de una línea que no cabe (se desliza; `as` para que el contenedor sea un título) | `TextMarquee` |

## Pantallas de ajustes

El índice y las secciones de Configuración se arman así; no hace falta CSS propio.

```tsx
<PageIntro icon={Settings} text="Ajusta cómo funciona y se ve la app." />
<Group>
  <Row
    leading={<Calendar />}
    leadingBox
    title="Ciclo de pago"
    description="Día del mes en que arranca tu ciclo"
    chevron
    onClick={abrir}
  />
</Group>
```

| Necesito | Uso |
|---|---|
| La tarjeta que explica la pantalla | `PageIntro` (`icon`, `text`; `title` solo si el encabezado no lo dice ya) |
| Una entrada que abre otra pantalla | `Row` con `leadingBox` y `chevron` |
| Un aviso o un valor en la fila | `meta` (dentro del área que se toca; un control propio va en `trailing`) |
| Un dato de solo lectura | `Row` sin `onClick`, con `meta` |
| Una acción («Descargar», «Eliminar») | `Row` con `leading` y `onClick` (`tone="danger"` si borra) |

## Pantalla y capas

| Necesito | Uso | No confundir con |
|---|---|---|
| Cabecera de pantalla (con `sticky` y `fade`: el contenido se desvanece por debajo en vez de una barra) | `ScreenHeader` | un `<h1>` con flecha propia |
| Navegación principal | `NavBar` (sin router: tú dices la activa) | `Tabs` |
| Hoja inferior o lateral (`side`: `bottom`, `right`, `left`) | `Sheet`; desde código, `useOverlay().sheet(Componente, props)` | un `<dialog>` propio |
| Acciones siempre a la vista al pie de una hoja que se desplaza | `StickyFooter` (dentro del contenido; se suelta con el teclado abierto) | un `position: sticky` propio |
| Aviso corto que se va solo | `showToast()` (con `<Toast />` montado) | `Snackbar` |
| Aviso que se queda, con acción; o que se va solo (`durationMs`), o que es un botón entero (`onClick`); tono `default`, `danger` o `success` | `useOverlay().snackbar()` (con `<SnackbarOutlet />`) | `Toast` |
| Aviso repetible sin apilar (mismo `key` renueva el abierto y reinicia su `durationMs`), con tope (`<OverlayProvider maxSnackbars={3}>`: sale el más viejo) y `onClose` (una vez, por cualquier causa de cierre; va después de `onDismiss`/`onClick`) | `useOverlay().snackbar({ key, onClose })` | un helper propio con temporizadores y mapa de avisos |
| Saber si hay una capa abierta (diálogo, menú o sheet; los snackbar no cuentan) | `useOverlay().isOpen()` | |
| Medir un elemento en JS (ancho y alto vivos) | `useElementSize()` (`ref={el.ref}`, `el.size()` = `{ width, height }` de la caja de borde; `0 × 0` sin elemento) | un `ResizeObserver` a mano |
| Saber en JS si la pantalla es angosta / una media query | `useMediaQuery(query)` (señal; `query` puede ser un accessor; en servidor, `false`). Solo para decidir qué **montar**: si basta con cambiar un estilo, resuélvelo en el CSS con `@media` | `window.matchMedia` o un `resize` a mano |

## Se montan una vez, en la raíz de la app

`<OverlayProvider>` (envuelve la app), `<Toast />`, `<TooltipHost />` y, si hay snackbars sobre una barra, `<SnackbarOutlet />`.

**Polyfill de `popover`:** el `OverlayProvider` lo instala solo al montar (solo en cliente, idempotente; en un navegador que ya trae `popover` no hace nada). Cubre `showPopover`, `hidePopover`, `popovertarget`, cierre con clic fuera o Esc y el evento `toggle` (`newState`): lo que usan `MenuPanel` y las capas, para Safari < 17. Si una app necesita `showPopover()` antes de montar el provider, llama a `installPopoverPolyfill()` (exportado); `isPopoverOpen(el)` lee el estado con o sin soporte nativo.

### Contexto de las capas (`useOverlay`)

Las capas (`sheet`, `confirm`, `menu`, `snackbar`) las dibuja el host, bajo el `OverlayProvider`; aun así **ven el contexto de quien las abrió**. `useOverlay()` captura el owner de Solid al llamarse (en el setup de un componente o hook) y lo guarda en cada capa que abre; el host monta su contenido con `createRoot(…, owner)` (`OwnedLayer`). Así una hoja que usa `useContext` de un provider que la app puso *debajo* del `OverlayProvider` lo encuentra.

- Llamar `useOverlay()` en el setup, no dentro de un manejador: ahí no hay owner y la capa cae al contexto del host.
- La capa no depende del ciclo de vida de quien la abrió: si ese componente se desmonta, la hoja sigue (el contexto se lee, no se suscribe). Su root se descarta cuando la capa termina de salir.
- El contexto sigue el árbol de owners, no el del DOM: reubicar nodos (`FollowTopSheet`) no lo afecta.

## Hooks y utilidades

`useDrag`, `useTap`, `usePill`, `useAnimatedHeight`, `useDebouncedValue`, `usePolling`, `useSlowLoading`, `useMediaQuery`, `useElementSize` · `relativeTime`, `errorMessage`, `mapWithConcurrency`, `sheetCloseMs`, `installPopoverPolyfill`, `isPopoverOpen`.

## Reglas al usarlos

- Colores, espacios, radios y duraciones salen de variables (`--space-*`, `--radius-*`, `--line`, `--border`…), no de números sueltos.
- Con flex o grid, `gap`; no márgenes. Un margen negativo es señal de que algo está mal armado.
- `--line` separa o contiene; `--border` es el contorno de lo que se toca o se escribe.
- En una misma línea, controles del mismo tamaño (`sm`, `md`, `lg`).
- La navegación la decide la app: los componentes solo avisan (`onSelect`, `onBack`).
