import Confirms from './confirms';
import Menus from './menus';
import Selects from './selects';
import Sheets from './sheets';

export default function LayersPage() {
  return (
    <>
      <Sheets />
      <Selects />
      <Menus />
      <Confirms />
    </>
  );
}
