# @enrique/ui

Librería de componentes Solid + CSS Modules, sin build.

- **Antes de crear un componente, lee [COMPONENTES.md](COMPONENTES.md).** Un export nuevo se anota ahí (una prueba lo exige).
- `src/styles/tokens.css` se genera: se edita `src/theme/tokens.ts` y se corre `bun run tokens`. Cada variable de un componente se declara en su `<Nombre>.tokens.ts`.
- Cada componente vive en `src/components/<grupo>/<Nombre>/`: `controls` (el control suelto), `fields` (filas de formulario), `actions`, `lists`, `navigation`, `layers` (una carpeta por capa, con su vista del overlay; `src/overlay/` es solo el motor), `content`.
- `X` es solo el control; `XRow` es `FieldRow` + `X`.
- Todo CSS de la lib va en `@layer ui.*`; todo `.tsx` se suma a `src/ssr.test.tsx`.
- Chequeos: `bun run lint`, `bun run typecheck`, `bun run test`. Las de navegador (`test:browser`), solo cuando se pidan.
