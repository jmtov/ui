// Render en servidor (pre-render de las apps): sin `document` ni `window`,
// montar y desmontar cada componente no puede tocar el DOM.
import { describe, expect, it } from 'bun:test';
import { readdirSync } from 'node:fs';
import { basename } from 'node:path';
import type { JSX } from 'solid-js';
import { renderToString } from 'solid-js/web';
import Avatar from './components/Avatar/Avatar';
import Button from './components/Button/Button';
import Chip from './components/Chip/Chip';
import ConfirmDialog from './components/ConfirmDialog/ConfirmDialog';
import EmptyState from './components/EmptyState/EmptyState';
import FieldInput from './components/FieldInput/FieldInput';
import FieldRow from './components/FieldRow/FieldRow';
import GridItem from './components/GridItem/GridItem';
import Group from './components/Group/Group';
import HelperText from './components/HelperText/HelperText';
import IconButton from './components/IconButton/IconButton';
import ItemGrid from './components/ItemGrid/ItemGrid';
import ListRow from './components/ListRow/ListRow';
import Menu from './components/Menu/Menu';
import NavBar from './components/NavBar/NavBar';
import PickerRow from './components/PickerRow/PickerRow';
import Row from './components/Row/Row';
import ScreenHeader from './components/ScreenHeader/ScreenHeader';
import SearchInput from './components/SearchInput/SearchInput';
import SectionTitle from './components/SectionTitle/SectionTitle';
import SegmentedControl from './components/SegmentedControl/SegmentedControl';
import Sheet from './components/Sheet/Sheet';
import GridItemSkeleton from './components/Skeletons/GridItem/GridItemSkeleton';
import RowSkeleton from './components/Skeletons/Row/RowSkeleton';
import Skeleton from './components/Skeletons/Skeleton/Skeleton';
import Snackbar from './components/Snackbar/Snackbar';
import StatusChip from './components/StatusChip/StatusChip';
import SwipeRow from './components/SwipeRow/SwipeRow';
import Tabs from './components/Tabs/Tabs';
import TextMarquee from './components/TextMarquee/TextMarquee';
import TextRow from './components/TextRow/TextRow';
import Toast from './components/Toast/Toast';
import TooltipHost from './components/TooltipHost/TooltipHost';
import ConfirmLayerView from './overlay/layers/ConfirmLayerView/ConfirmLayerView';
import MenuLayerView from './overlay/layers/MenuLayerView/MenuLayerView';
import SheetLayerView from './overlay/layers/SheetLayerView/SheetLayerView';
import SnackbarLayerView from './overlay/layers/SnackbarLayerView/SnackbarLayerView';
import OverlayHost from './overlay/OverlayHost';
import OverlayProvider from './overlay/OverlayProvider';
import SnackbarOutlet from './overlay/SnackbarOutlet';
import FollowTopSheet from './topSheet/FollowTopSheet';

const noop = () => {};
const yes = () => true;

const cases: Record<string, () => JSX.Element> = {
  Sheet: () => (
    <Sheet open title="Hoja" onClose={noop}>
      <input />
    </Sheet>
  ),
  FollowTopSheet: () => <FollowTopSheet>x</FollowTopSheet>,
  Group: () => (
    <Group title="Grupo" hint="Nota">
      x
    </Group>
  ),
  FieldRow: () => (
    <>
      <FieldRow label="Fila" error="Falta el monto">
        x
      </FieldRow>
      <FieldRow label="Varios" as="div">
        x
      </FieldRow>
    </>
  ),
  FieldInput: () => <FieldInput value="x" onInput={noop} class="extra" />,
  PickerRow: () => (
    <PickerRow
      label="Fecha"
      text="4 mar"
      type="date"
      value="2026-03-04"
      onInput={noop}
      error="Fecha inválida"
    />
  ),
  Row: () => <Row title="Fila" description="Detalle" onClick={noop} />,
  TextRow: () => (
    <TextRow label="Nombre" value="Luz" onInput={noop} error="Obligatorio" />
  ),
  SegmentedControl: () => (
    <SegmentedControl
      label="Vista"
      options={[{ id: 'a', name: 'A' }]}
      value="a"
      onChange={noop}
    />
  ),
  SectionTitle: () => <SectionTitle count={0}>Sección</SectionTitle>,
  Avatar: () => <Avatar name="Luz Espejo" />,
  EmptyState: () => (
    <EmptyState title="Nada" action={{ label: 'Crear', onClick: noop }} />
  ),
  Button: () => (
    <Button label="Guardar" icon={() => 'x'} tone="accent" pressed>
      Guardar
    </Button>
  ),
  Chip: () => <Chip onClick={noop}>Chip</Chip>,
  ConfirmDialog: () => (
    <ConfirmDialog open title="¿Seguro?" onConfirm={noop} onClose={noop} />
  ),
  GridItem: () => <GridItem title="Celda" onClick={noop} />,
  HelperText: () => <HelperText tone="danger">Ayuda</HelperText>,
  IconButton: () => <IconButton label="Ícono" icon={() => 'x'} pressed />,
  ItemGrid: () => <ItemGrid>x</ItemGrid>,
  ListRow: () => <ListRow title="Fila" favorite onClick={noop} />,
  NavBar: () => (
    <NavBar
      label="Secciones"
      tabs={[{ label: 'A', icon: () => 'x', active: true, onSelect: noop }]}
    />
  ),
  Menu: () => (
    <OverlayProvider>
      <Menu label="Más" items={[]} />
    </OverlayProvider>
  ),
  ScreenHeader: () => <ScreenHeader title="Título" onBack={noop} sticky />,
  SearchInput: () => <SearchInput value="a" onInput={noop} />,
  Skeleton: () => <Skeleton />,
  GridItemSkeleton: () => <GridItemSkeleton />,
  RowSkeleton: () => <RowSkeleton />,
  Snackbar: () => <Snackbar message="Aviso" onClose={noop} />,
  StatusChip: () => <StatusChip label="Estado">ok</StatusChip>,
  SwipeRow: () => (
    <SwipeRow icon="x" onTrigger={noop}>
      x
    </SwipeRow>
  ),
  Tabs: () => (
    <Tabs
      label="Vistas"
      tabs={[{ key: 'a', name: 'A' }]}
      active="a"
      onSelect={noop}
    />
  ),
  TextMarquee: () => <TextMarquee text="Largo" />,
  Toast: () => <Toast />,
  TooltipHost: () => <TooltipHost />,
  ConfirmLayerView: () => (
    <ConfirmLayerView
      layer={{
        kind: 'confirm',
        id: 1,
        options: { title: '¿Seguro?' },
        open: yes,
        pending: () => false,
        cancel: noop,
        accept: async () => {},
      }}
    />
  ),
  MenuLayerView: () => (
    <MenuLayerView
      layer={{
        kind: 'menu',
        id: 2,
        anchor: undefined as unknown as HTMLElement,
        content: () => ({ groups: [] }),
        open: yes,
        cancel: noop,
      }}
    />
  ),
  SheetLayerView: () => (
    <SheetLayerView
      layer={{
        kind: 'sheet',
        id: 3,
        component: () => <p>x</p>,
        props: {},
        open: yes,
        close: noop,
        cancel: noop,
      }}
    />
  ),
  SnackbarLayerView: () => (
    <SnackbarLayerView
      layer={{
        kind: 'snackbar',
        id: 4,
        options: () => ({ message: 'Aviso' }),
        open: yes,
        cancel: noop,
      }}
    />
  ),
  OverlayHost: () => <OverlayHost layers={() => []} />,
  OverlayProvider: () => <OverlayProvider>x</OverlayProvider>,
  SnackbarOutlet: () => (
    <OverlayProvider>
      <SnackbarOutlet />
    </OverlayProvider>
  ),
};

describe('render en servidor', () => {
  it('corre sin DOM', () => {
    expect(typeof document).toBe('undefined');
    expect(typeof window).toBe('undefined');
  });

  it('cubre todos los componentes de src', () => {
    const files = readdirSync(import.meta.dir, { recursive: true })
      .map(String)
      .filter((file) => file.endsWith('.tsx') && !file.endsWith('.test.tsx'))
      .map((file) => basename(file, '.tsx'));
    expect(Object.keys(cases).sort()).toEqual(files.sort());
  });

  for (const [name, render] of Object.entries(cases)) {
    it(name, async () => {
      expect(() => renderToString(render)).not.toThrow();
      // Solid limpia la raíz en la tarea siguiente: ahí corren los `onCleanup`.
      await Bun.sleep(0);
    });
  }
});
