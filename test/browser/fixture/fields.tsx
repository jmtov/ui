// Página mínima para las pruebas de TextRow, SegmentedControl, Group y ScreenHeader.
import { createSignal } from 'solid-js';
import { render } from 'solid-js/web';
import '../../../src/styles/tokens.css';
import {
  Group,
  ScreenHeader,
  SegmentedControl,
  type SegmentedOption,
  TextRow,
} from '../../../src';

type Modo = 'dia' | 'semana' | 'mes';

const MODOS: SegmentedOption<Modo>[] = [
  { id: 'dia', name: 'Día' },
  { id: 'semana', name: 'Semana' },
  { id: 'mes', name: 'Mes' },
];

function App() {
  const [monto, setMonto] = createSignal('12');
  const [nombre, setNombre] = createSignal('');
  const [foco, setFoco] = createSignal(0);
  const [modo, setModo] = createSignal<Modo>('semana');
  return (
    <>
      <ScreenHeader title="Campos" />
      <Group title="Cuenta">
        <TextRow
          label="Monto"
          value={monto()}
          onInput={setMonto}
          inputMode="decimal"
          selectOnFocus
          onFocus={() => setFoco((n) => n + 1)}
        />
        <TextRow label="Nombre" value={nombre()} onInput={setNombre} />
        <SegmentedControl
          label="Vista"
          options={MODOS}
          value={modo()}
          onChange={setModo}
        />
      </Group>
      <div id="tres">
        <Group title="Tres filas">
          <TextRow label="Uno" value="a" onInput={() => {}} />
          <TextRow label="Dos" value="b" onInput={() => {}} />
          <TextRow label="Tres" value="c" onInput={() => {}} />
        </Group>
      </div>
      <Group>
        <SegmentedControl
          label="Bloqueado"
          options={MODOS}
          value="dia"
          disabled
          onChange={() => {}}
        />
      </Group>
      <p data-testid="monto">{monto()}</p>
      <p data-testid="nombre">{nombre()}</p>
      <p data-testid="foco">{foco()}</p>
      <p data-testid="modo">{modo()}</p>
    </>
  );
}

render(() => <App />, document.getElementById('root') as HTMLElement);
