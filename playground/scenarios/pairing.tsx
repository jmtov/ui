import { createSignal, For } from 'solid-js';
import {
  Button,
  DeviceSheet,
  Dot,
  describeDeviceStatus,
  deviceDot,
  Group,
  type PairedStatus,
  type PairingFlowView,
  PairingSheet,
  type PairingStep,
  Row,
} from '../../src';
import { logLine } from '../log';

const STEPS: PairingStep[] = [
  'choose',
  'show',
  'scan',
  'connecting',
  'confirm',
  'syncing',
  'done',
  'error',
];
const STATUSES: PairedStatus[] = [
  'connected',
  'connecting',
  'syncing',
  'waiting',
  'failed',
  'unreachable',
];

/** Un flujo de mentira: cada botón salta de paso, sin conectar nada. */
export default function Pairing() {
  const [open, setOpen] = createSignal(false);
  const [step, setStep] = createSignal<PairingStep>('choose');
  const [shown, setShown] = createSignal<PairedStatus>();

  const flow: PairingFlowView = {
    step,
    code: () => 'demo1.esto-es-un-codigo-de-muestra',
    notice: () => '',
    problem: () => 'El código venció.',
    result: () => ({
      received: { notas: { added: 3, updated: 0 } },
      sent: 5,
      invalid: 0,
    }),
    copied: () => false,
    show: () => setStep('show'),
    scan: () => setStep('scan'),
    receive: (text) => {
      logLine(`leído: ${text}`);
      setStep('connecting');
    },
    paste: () => {
      setStep('connecting');
    },
    copy: () => {
      logLine('copiar');
    },
    accept: () => {
      setStep('done');
    },
    restart: () => setStep('choose'),
  };

  const start = (next: PairingStep) => {
    setStep(next);
    setOpen(true);
  };

  let timers: ReturnType<typeof setTimeout>[] = [];
  const stop = () => {
    for (const timer of timers) clearTimeout(timer);
    timers = [];
  };
  const tour = () => {
    stop();
    start('choose');
    const path: PairingStep[] = ['show', 'confirm', 'syncing', 'done'];
    timers = path.map((name, index) =>
      setTimeout(() => setStep(name), 2500 * (index + 1)),
    );
  };

  return (
    <div class="pg__card">
      <strong>Emparejar dispositivos</strong>
      <p class="pg__muted">
        Cada botón abre la hoja en ese paso. Abajo, el renglón de cada estado.
      </p>
      <div class="pg__row">
        <Button variant="solid" onClick={tour}>
          recorrido
        </Button>
        <For each={STEPS}>
          {(name) => <Button onClick={() => start(name)}>{name}</Button>}
        </For>
      </div>
      <Group>
        <For each={STATUSES}>
          {(status) => (
            <Row
              leading={<Dot {...deviceDot(status)} />}
              title="App en iPhone"
              description={describeDeviceStatus(status, 2)}
              onClick={() => setShown(status)}
            />
          )}
        </For>
      </Group>
      <PairingSheet
        open={open()}
        onClose={() => {
          stop();
          setOpen(false);
        }}
        close={() => setOpen(false)}
        flow={flow}
        appName="Demo"
      />
      <DeviceSheet
        open={shown() !== undefined}
        onClose={() => setShown(undefined)}
        close={() => setShown(undefined)}
        name="App en iPhone"
        status={shown() ?? 'waiting'}
        received={2}
        pairedAt="Hoy · 14:05"
        seenAt="Ayer · 22:10"
        onForget={() => {
          logLine('olvidar');
        }}
      />
    </div>
  );
}
