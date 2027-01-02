// Lo que se sabe de un emparejado, y olvidarlo. Confirmar es de quien lo usa.
import Trash from 'lucide-solid/icons/trash';
import Dot from '../../content/Dot/Dot';
import Group from '../../fields/Group/Group';
import Row from '../../lists/Row/Row';
import Sheet from '../Sheet/Sheet';
import styles from './DeviceSheet.module.css';
import type { DeviceSheetProps } from './DeviceSheet.types';
import { describeDeviceStatus, deviceDot } from './DeviceSheet.utils';

export default function DeviceSheet(props: DeviceSheetProps) {
  return (
    <Sheet
      open={props.open}
      onClose={props.onClose}
      title={props.name}
      autofocus={false}
    >
      <div class={styles.body} data-part="device-sheet">
        <Group>
          <Row
            leading={<Dot {...deviceDot(props.status)} />}
            title={describeDeviceStatus(props.status, props.received)}
          />
          <Row title="Enlazados" description={props.pairedAt} />
          <Row
            title="Última conexión"
            description={props.status === 'connected' ? 'Ahora' : props.seenAt}
          />
        </Group>
        <Group>
          <Row
            leading={<Trash class={styles.icon} />}
            title="Olvidar dispositivo"
            tone="danger"
            onClick={() => props.onForget()}
          />
        </Group>
      </div>
    </Sheet>
  );
}
