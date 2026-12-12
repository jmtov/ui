// Al pie de la hoja de una variable: qué componentes la usan.
import { HelperText } from '../../src';

export default function UsageNote(props: { users: string[] }) {
  return (
    <HelperText>
      {props.users.length
        ? `Dónde se usa (${props.users.length}): ${props.users.join(', ')}.`
        : 'Ningún componente la usa.'}
    </HelperText>
  );
}
