// «Agregar dispositivo», paso a paso: uno muestra un código y el otro lo lee. Solo
// pinta: el flujo (y la conexión) lo pone la app.
import Check from 'lucide-solid/icons/check';
import ClipboardPaste from 'lucide-solid/icons/clipboard-paste';
import Copy from 'lucide-solid/icons/copy';
import QrCodeIcon from 'lucide-solid/icons/qr-code';
import RefreshCw from 'lucide-solid/icons/refresh-cw';
import ScanLine from 'lucide-solid/icons/scan-line';
import { Match, Show, Switch } from 'solid-js';
import Button from '../../actions/Button/Button';
import QrCode from '../../content/QrCode/QrCode';
import QrScanner from '../../controls/QrScanner/QrScanner';
import HelperText from '../../fields/HelperText/HelperText';
import Sheet from '../Sheet/Sheet';
import PairingBody from './PairingBody';
import PairingHero from './PairingHero';
import styles from './PairingSheet.module.css';
import type { PairingSheetProps } from './PairingSheet.types';
import { describePairingResult } from './PairingSheet.utils';

export default function PairingSheet(props: PairingSheetProps) {
  const flow = () => props.flow;
  const is = (name: ReturnType<PairingSheetProps['flow']['step']>) =>
    flow().step() === name;

  return (
    <Sheet
      open={props.open}
      onClose={props.onClose}
      title="Agregar dispositivo"
      autofocus={false}
    >
      <PairingBody>
        <PairingHero step={flow().step()} />
        <Switch>
          <Match when={is('choose')}>
            <div class={styles.hero}>
              <p class={styles.text}>
                Conecta dos dispositivos. Ten {props.appName} abierta en los
                dos, en la misma red WiFi.
              </p>
            </div>
            <div class={styles.actions}>
              <Button
                variant="solid"
                icon={QrCodeIcon}
                onClick={() => flow().show()}
              >
                Mostrar mi código
              </Button>
              <Button icon={ScanLine} onClick={() => flow().scan()}>
                Escanear un código
              </Button>
            </div>
          </Match>

          <Match when={is('show')}>
            <p class={styles.text}>
              En el otro dispositivo, dentro de {props.appName}, toca «Escanear
              un código».
            </p>
            <QrCode text={flow().code()} label="Código QR para conectar" />
            <p class={styles.note} role="status">
              <RefreshCw class={styles.spin} aria-hidden="true" />
              Esperando al otro dispositivo…
            </p>
            <div class={styles.actions}>
              <Button
                icon={flow().copied() ? Check : Copy}
                onClick={() => void flow().copy()}
              >
                {flow().copied() ? 'Copiado' : 'Copiar el código'}
              </Button>
            </div>
          </Match>

          <Match when={is('scan')}>
            <p class={styles.text}>Apunta al código del otro dispositivo.</p>
            <QrScanner
              onRead={(text) => flow().receive(text)}
              blockedText="No se pudo abrir la cámara. Copia el código en el otro dispositivo y pégalo aquí."
            />
            <div class={styles.actions}>
              <Button icon={ClipboardPaste} onClick={() => void flow().paste()}>
                Pegar el código
              </Button>
            </div>
          </Match>

          <Match when={is('connecting')}>
            <div class={styles.hero}>
              <p class={styles.text} role="status">
                Conectando con el otro dispositivo…
              </p>
            </div>
          </Match>

          <Match when={is('confirm')}>
            <div class={styles.hero}>
              <p class={styles.text}>
                Un dispositivo leyó tu código. Acepta solo si es el tuyo.
              </p>
            </div>
            <div class={styles.actions}>
              <Button
                variant="solid"
                icon={Check}
                onClick={() => void flow().accept()}
              >
                Sincronizar
              </Button>
              <Button onClick={() => flow().restart()}>Cancelar</Button>
            </div>
          </Match>

          <Match when={is('syncing')}>
            <div class={styles.hero}>
              <p class={styles.text} role="status">
                Sincronizando… Si el otro pregunta, acepta allá.
              </p>
            </div>
          </Match>

          <Match when={is('done')}>
            <div class={styles.hero}>
              <p class={styles.text} role="status">
                <Show when={flow().result()}>
                  {(result) => describePairingResult(result())}
                </Show>
              </p>
              <p class={styles.text}>
                Quedan emparejados: mientras {props.appName} esté abierta en los
                dos, lo que cambies pasa solo al otro.
              </p>
            </div>
            <div class={styles.actions}>
              <Button
                variant="solid"
                icon={Check}
                onClick={() => props.close()}
              >
                Listo
              </Button>
            </div>
          </Match>

          <Match when={is('error')}>
            <div class={styles.hero}>
              <p class={styles.text} role="alert">
                {flow().problem()}
              </p>
            </div>
            <div class={styles.actions}>
              <Button
                variant="solid"
                icon={RefreshCw}
                onClick={() => flow().restart()}
              >
                Intentar de nuevo
              </Button>
            </div>
          </Match>
        </Switch>
        <Show when={flow().notice()}>
          <HelperText tone="danger">{flow().notice()}</HelperText>
        </Show>
      </PairingBody>
    </Sheet>
  );
}
