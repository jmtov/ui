// Un componente, plegado: sus variables y las globales que hereda.
import { createSignal, For, Show } from 'solid-js';
import { Button, Collapsible, Group } from '../../src';
import type { OwnToken, VarName } from '../../src/theme/theme.types';
import { raw, render } from '../../src/theme/values.utils';
import { COMPONENT_TOKENS } from '../tokens';
import { changed } from './changes.store';
import SchemaToken from './SchemaToken';
import { ownValue } from './schema.utils';
import type { COMPONENTS } from './usage';

function Row(props: { name: VarName; token: OwnToken; component: string }) {
  // con valor declarado se edita como una global
  if (props.token.value)
    return (
      <SchemaToken
        name={props.name}
        token={{ ...props.token, value: props.token.value }}
      />
    );
  const fallback =
    COMPONENT_TOKENS.find((t) => t.name === props.name)?.fallback ?? '';
  const value = ownValue(fallback) ?? raw(fallback);
  return (
    <SchemaToken
      name={props.name}
      token={{ ...props.token, value }}
      own={{ component: props.component, fallback: render(value) }}
    />
  );
}

export default function ComponentGroup(props: {
  component: (typeof COMPONENTS)[number];
  /** El texto del filtro: con él se abre y muestra lo que coincide. */
  filter: string;
}) {
  // al restablecer se montan de nuevo las filas, para que lean el valor
  const [epoch, setEpoch] = createSignal(0);
  const entries = () => Object.entries(props.component.tokens);
  const rows = () => {
    const text = props.filter.toLowerCase();
    return props.component.component.toLowerCase().includes(text)
      ? entries()
      : entries().filter(([name]) => name.includes(text));
  };

  function reset() {
    for (const [name] of entries())
      document.documentElement.style.removeProperty(name);
    setEpoch(epoch() + 1);
    changed();
  }

  return (
    <Show when={rows().length > 0}>
      <Collapsible
        as="h3"
        title={props.component.component}
        note={String(entries().length)}
        defaultOpen={false}
        open={props.filter ? true : undefined}
      >
        <div class="pg__component">
          <For each={[epoch()]}>
            {() => (
              <Group
                hint={
                  props.component.inherits.length
                    ? `Hereda: ${props.component.inherits.join(', ')}`
                    : undefined
                }
              >
                <For each={rows()}>
                  {([name, token]) => (
                    <Row
                      name={name as VarName}
                      token={token}
                      component={props.component.component}
                    />
                  )}
                </For>
              </Group>
            )}
          </For>
          <Button size="sm" onClick={reset}>
            Restablecer
          </Button>
        </div>
      </Collapsible>
    </Show>
  );
}
