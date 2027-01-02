// Render en servidor (pre-render de las apps): sin `document` ni `window`,
// montar y desmontar cada componente no puede tocar el DOM.
import { describe, expect, it } from 'bun:test';
import { readdirSync } from 'node:fs';
import { basename } from 'node:path';
import type { JSX } from 'solid-js';
import { renderToString } from 'solid-js/web';
import Button from './components/actions/Button/Button';
import IconButton from './components/actions/IconButton/IconButton';
import Menu from './components/actions/Menu/Menu';
import StickyFooter from './components/actions/StickyFooter/StickyFooter';
import AttentionDot from './components/content/AttentionDot/AttentionDot';
import Avatar from './components/content/Avatar/Avatar';
import Collapsible from './components/content/Collapsible/Collapsible';
import Dot from './components/content/Dot/Dot';
import EmptyState from './components/content/EmptyState/EmptyState';
import PageIntro from './components/content/PageIntro/PageIntro';
import QrCode from './components/content/QrCode/QrCode';
import SafeArea from './components/content/SafeArea/SafeArea';
import SectionTitle from './components/content/SectionTitle/SectionTitle';
import GridItemSkeleton from './components/content/Skeletons/GridItem/GridItemSkeleton';
import RowSkeleton from './components/content/Skeletons/Row/RowSkeleton';
import Skeleton from './components/content/Skeletons/Skeleton/Skeleton';
import StatusChip from './components/content/StatusChip/StatusChip';
import TextMarquee from './components/content/TextMarquee/TextMarquee';
import TitleBar from './components/content/TitleBar/TitleBar';
import Checkbox from './components/controls/Checkbox/Checkbox';
import Chip from './components/controls/Chip/Chip';
import ChipGroup from './components/controls/ChipGroup/ChipGroup';
import ColorPicker from './components/controls/ColorPicker/ColorPicker';
import FieldInput from './components/controls/FieldInput/FieldInput';
import FileInput from './components/controls/FileInput/FileInput';
import IconPicker from './components/controls/IconPicker/IconPicker';
import MoneyInput from './components/controls/MoneyInput/MoneyInput';
import PickerInput from './components/controls/PickerInput/PickerInput';
import QrScanner from './components/controls/QrScanner/QrScanner';
import SearchInput from './components/controls/SearchInput/SearchInput';
import SegmentedControl from './components/controls/SegmentedControl/SegmentedControl';
import Slider from './components/controls/Slider/Slider';
import Switch from './components/controls/Switch/Switch';
import TextArea from './components/controls/TextArea/TextArea';
import CheckRow from './components/fields/CheckRow/CheckRow';
import ChipsRow from './components/fields/ChipsRow/ChipsRow';
import ChoiceRow from './components/fields/ChoiceRow/ChoiceRow';
import ColorRow from './components/fields/ColorRow/ColorRow';
import FieldRow from './components/fields/FieldRow/FieldRow';
import FieldRowSlot from './components/fields/FieldRow/FieldRowSlot';
import FileRow from './components/fields/FileRow/FileRow';
import Group from './components/fields/Group/Group';
import HelperText from './components/fields/HelperText/HelperText';
import IconRow from './components/fields/IconRow/IconRow';
import MoneyRow from './components/fields/MoneyRow/MoneyRow';
import PickerRow from './components/fields/PickerRow/PickerRow';
import SegmentedRow from './components/fields/SegmentedRow/SegmentedRow';
import SelectRow from './components/fields/SelectRow/SelectRow';
import SliderRow from './components/fields/SliderRow/SliderRow';
import SwitchRow from './components/fields/SwitchRow/SwitchRow';
import TextAreaRow from './components/fields/TextAreaRow/TextAreaRow';
import TextRow from './components/fields/TextRow/TextRow';
import ConfirmDialog from './components/layers/ConfirmDialog/ConfirmDialog';
import ConfirmLayerView from './components/layers/ConfirmDialog/ConfirmLayerView';
import DeviceSheet from './components/layers/DeviceSheet/DeviceSheet';
import MenuPanel from './components/layers/MenuPanel/MenuPanel';
import PairingBody from './components/layers/PairingSheet/PairingBody';
import PairingHero from './components/layers/PairingSheet/PairingHero';
import PairingSheet from './components/layers/PairingSheet/PairingSheet';
import SelectSheet from './components/layers/SelectSheet/SelectSheet';
import Sheet from './components/layers/Sheet/Sheet';
import SheetLayerView from './components/layers/Sheet/SheetLayerView';
import Snackbar from './components/layers/Snackbar/Snackbar';
import SnackbarLayerView from './components/layers/Snackbar/SnackbarLayerView';
import SnackbarOutlet from './components/layers/Snackbar/SnackbarOutlet';
import Toast from './components/layers/Toast/Toast';
import TooltipHost from './components/layers/TooltipHost/TooltipHost';
import GridItem from './components/lists/GridItem/GridItem';
import ItemGrid from './components/lists/ItemGrid/ItemGrid';
import ListRow from './components/lists/ListRow/ListRow';
import Row from './components/lists/Row/Row';
import SwipeRow from './components/lists/SwipeRow/SwipeRow';
import NavBar from './components/navigation/NavBar/NavBar';
import PageTabs from './components/navigation/PageTabs/PageTabs';
import ScreenHeader from './components/navigation/ScreenHeader/ScreenHeader';
import TabContent from './components/navigation/TabContent/TabContent';
import Tabs from './components/navigation/Tabs/Tabs';
import { useMediaQuery } from './hooks/useMediaQuery/useMediaQuery';
import OverlayHost from './overlay/OverlayHost';
import OverlayProvider from './overlay/OverlayProvider';
import OwnedLayer from './overlay/OwnedLayer';
import FollowTopSheet from './topSheet/FollowTopSheet';

const noop = () => {};
const yes = () => true;
const TONES = ['default', 'accent', 'success', 'warning', 'danger'] as const;

const pairingFlow = {
  step: () => 'syncing' as const,
  code: () => 'codigo',
  notice: () => '',
  problem: () => '',
  result: () => undefined,
  copied: () => false,
  show: noop,
  scan: noop,
  receive: noop,
  paste: noop,
  copy: noop,
  accept: noop,
  restart: noop,
};

const cases: Record<string, () => JSX.Element> = {
  QrCode: () => <QrCode text="codigo" />,
  QrScanner: () => <QrScanner onRead={noop} />,
  DeviceSheet: () => (
    <DeviceSheet
      open
      onClose={noop}
      close={noop}
      name="App en iPhone"
      status="connected"
      received={2}
      pairedAt="Hoy"
      seenAt="Ayer"
      onForget={noop}
    />
  ),
  PairingBody: () => <PairingBody>x</PairingBody>,
  PairingHero: () => (
    <>
      <PairingHero step="choose" />
      <PairingHero step="done" />
    </>
  ),
  PairingSheet: () => (
    <PairingSheet
      open
      onClose={noop}
      close={noop}
      flow={pairingFlow}
      appName="Demo"
    />
  ),
  Sheet: () => (
    <Sheet open title="Hoja" onClose={noop}>
      <input />
    </Sheet>
  ),
  FollowTopSheet: () => <FollowTopSheet>x</FollowTopSheet>,
  Group: () => (
    <>
      <Group title="Grupo" hint="Nota">
        x
      </Group>
      <Group
        title="Con acciones"
        actions={<IconButton label="Añadir" icon={() => 'x'} size="xs" />}
      >
        x
      </Group>
      <Group actions={<IconButton label="Añadir" icon={() => 'x'} />}>x</Group>
      <Group bare title="Sin tarjeta" hint="Nota">
        <Group bare as="h2">
          x
        </Group>
        <Group title="Tarjeta">x</Group>
      </Group>
    </>
  ),
  FieldRowSlot: () => <FieldRowSlot open>Texto</FieldRowSlot>,
  FieldRow: () => (
    <>
      <FieldRow label="Fila" error="Falta el monto">
        x
      </FieldRow>
      <FieldRow label="Varios" as="div">
        x
      </FieldRow>
      <FieldRow
        label="Con nota"
        icon={() => <svg aria-hidden="true" />}
        hint="Formato"
        valueText="2 de 4"
        stacked
      >
        x
      </FieldRow>
    </>
  ),
  FieldInput: () => <FieldInput value="x" onInput={noop} class="extra" />,
  MoneyInput: () => <MoneyInput value="80000" onInput={noop} />,
  MoneyRow: () => <MoneyRow label="Valor" value="80000" onInput={noop} />,
  PickerInput: () => (
    <PickerInput
      aria-label="Fecha"
      text="4 mar"
      type="date"
      value="2026-03-04"
      onInput={noop}
    />
  ),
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
  SelectSheet: () => (
    <OverlayProvider>
      <SelectSheet
        open
        title="Elegir"
        items={[{ id: 'a', title: 'A' }]}
        selection="multiple"
        selected={[]}
        manage={{ remove: async () => true }}
        close={noop}
        onClose={noop}
      />
    </OverlayProvider>
  ),
  StickyFooter: () => <StickyFooter>Guardar</StickyFooter>,
  ChoiceRow: () => (
    <ChoiceRow
      label="Responsable"
      value="Elegir…"
      empty
      error="Falta"
      onClick={noop}
    />
  ),
  SelectRow: () => (
    <OverlayProvider>
      <SelectRow
        label="Responsable"
        items={[{ id: 'a', title: 'A' }]}
        selection="single"
        value={['a']}
        onChange={noop}
        placeholder="Nadie"
        error="Falta"
      />
    </OverlayProvider>
  ),
  TextArea: () => <TextArea aria-label="Notas" value="Texto" onInput={noop} />,
  TextAreaRow: () => (
    <TextAreaRow label="Notas" value="Texto" onInput={noop} error="Falta" />
  ),
  Checkbox: () => (
    <>
      {TONES.map((tone) => (
        <>
          <Checkbox checked tone={tone} onChange={noop} aria-label="Activa" />
          <Checkbox
            checked={false}
            tone={tone}
            onChange={noop}
            aria-label="Apagada"
          />
        </>
      ))}
    </>
  ),
  Switch: () => (
    <>
      {TONES.map((tone) => (
        <>
          <Switch checked tone={tone} onChange={noop} aria-label="Encendido" />
          <Switch
            checked={false}
            tone={tone}
            onChange={noop}
            aria-label="Apagado"
          />
        </>
      ))}
    </>
  ),
  SwitchRow: () => (
    <SwitchRow
      label="Avisos"
      checked
      onChange={noop}
      error="Hace falta"
      hint="Nota"
    />
  ),
  ColorPicker: () => (
    <ColorPicker
      aria-label="Color"
      options={[{ id: 'rojo', color: '#e5484d', name: 'Rojo' }]}
      value="rojo"
      onChange={noop}
    />
  ),
  ColorRow: () => (
    <ColorRow
      label="Color"
      options={[{ id: 'rojo', color: '#e5484d', name: 'Rojo' }]}
      value="rojo"
      onChange={noop}
      hint="Nota"
    />
  ),
  IconPicker: () => (
    <IconPicker
      aria-label="Ícono"
      options={[{ id: 'a', icon: () => 'x', name: 'A' }]}
      value="a"
      onChange={noop}
      showNames
    />
  ),
  IconRow: () => (
    <IconRow
      label="Ícono"
      options={[{ id: 'a', icon: () => 'x', name: 'A' }]}
      value="a"
      onChange={noop}
      showNames
    />
  ),
  Slider: () => (
    <Slider
      aria-label="Intensidad"
      value={3}
      onChange={noop}
      ends={['Nada', 'Mucho']}
    />
  ),
  SliderRow: () => (
    <SliderRow
      label="Intensidad"
      value={undefined}
      onChange={noop}
      ends={['Nada', 'Mucho']}
      error="Elige un nivel"
    />
  ),
  FileInput: () => (
    <>
      <FileInput
        accept=".md"
        file={{ name: 'nota.md', size: 2048 }}
        onFile={noop}
        zoneHint="Markdown"
        aria-label="Archivo"
      />
      <FileInput
        variant="dropzone"
        accept=".md"
        file={null}
        onFile={noop}
        hint="Markdown"
        aria-label="Archivo"
      />
      <FileInput
        variant="dropzone"
        accept=".md"
        file={{ name: 'nota.md', size: 2048 }}
        reading
        onFile={noop}
        aria-label="Archivo"
      />
    </>
  ),
  FileRow: () => (
    <FileRow
      label="Archivo"
      accept=".md"
      file={{ name: 'nota.md', size: 2048 }}
      onFile={noop}
      zoneHint="Markdown"
      hint="Nota"
    />
  ),
  ChipGroup: () => (
    <ChipGroup
      aria-label="Temas"
      options={[{ id: 'a', name: 'A', icon: () => 'x' }]}
      value={['a']}
      onChange={noop}
    />
  ),
  ChipsRow: () => (
    <ChipsRow
      label="Temas"
      options={[{ id: 'a', name: 'A', icon: () => 'x' }]}
      value={['a']}
      onChange={noop}
      error="Falta"
    />
  ),
  CheckRow: () => (
    <CheckRow label="Activa" checked onChange={noop} error="Falta" />
  ),
  SegmentedControl: () => (
    <SegmentedControl
      aria-label="Vista"
      options={[{ id: 'a', name: 'A' }]}
      value="a"
      onChange={noop}
    />
  ),
  SegmentedRow: () => (
    <SegmentedRow
      label="Vista"
      options={[{ id: 'a', name: 'A' }]}
      value="a"
      onChange={noop}
    />
  ),
  SectionTitle: () => (
    <>
      <SectionTitle count={0}>Sección</SectionTitle>
      <SectionTitle
        class="extra"
        actions={<IconButton label="Añadir" icon={() => 'x'} size="xs" />}
      >
        Con acciones
      </SectionTitle>
    </>
  ),
  TitleBar: () => (
    <>
      <TitleBar>Sin acciones</TitleBar>
      <TitleBar actions={<button type="button">x</button>}>
        <h2>Título</h2>
      </TitleBar>
    </>
  ),
  SafeArea: () => (
    <SafeArea edges={['top', 'bottom']} class="x">
      Contenido
    </SafeArea>
  ),
  AttentionDot: () => (
    <AttentionDot show>
      <button type="button">Más</button>
    </AttentionDot>
  ),
  Dot: () => (
    <>
      <Dot />
      <Dot tone="danger" size="lg" ping ring />
      <Dot label="Tiene problemas" />
      <Dot tone="warning" tooltip="Falta un campo" />
    </>
  ),
  Collapsible: () => (
    <Collapsible title="Fijados" note="(1)" noteAlways>
      Contenido
    </Collapsible>
  ),
  PageTabs: () => (
    <PageTabs
      label="Secciones"
      tabs={[{ key: 'a', name: 'Una', count: 2 }]}
      active="a"
      onSelect={() => {}}
    />
  ),
  TabContent: () => (
    <TabContent current="a" order={['a']}>
      {(shown) => <p>{shown()}</p>}
    </TabContent>
  ),
  Avatar: () => <Avatar name="Luz Espejo" />,
  PageIntro: () => (
    <PageIntro icon={() => <svg />} title="Respaldo" text="Un archivo" />
  ),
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
  MenuPanel: () => (
    <MenuPanel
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
  OwnedLayer: () => <OwnedLayer>{() => 'x'}</OwnedLayer>,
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

describe('Sheet al costado', () => {
  const html = (side: 'right' | 'left') =>
    renderToString(() => (
      <Sheet open title="Hoja" side={side} onClose={noop}>
        <input />
      </Sheet>
    ));

  it('left y right marcan su lado, comparten la clase aside y traen cerrar', () => {
    for (const side of ['right', 'left'] as const) {
      const out = html(side);
      expect(out).toContain(`data-side="${side}"`);
      expect(out).toContain(`sheet--${side}`);
      expect(out).toContain('sheet--aside');
      expect(out).toContain('aria-label="Cerrar"');
    }
    expect(html('left')).not.toContain('sheet--right');
  });
});

describe('acciones junto al título', () => {
  const action = () => <IconButton label="Añadir" icon={() => 'x'} size="xs" />;
  const html = (render: () => JSX.Element) => renderToString(render);

  it('SectionTitle sin acciones no dibuja la fila', () => {
    const out = html(() => <SectionTitle class="extra">Hola</SectionTitle>);
    expect(out).not.toContain('title-bar');
    expect(out).not.toContain('title-actions');
    expect(out).toContain('extra');
  });

  it('SectionTitle con acciones las dibuja tras el título', () => {
    const out = html(() => (
      <SectionTitle actions={action()} class="extra">
        Hola
      </SectionTitle>
    ));
    expect(out).toContain('title-bar');
    expect(out.indexOf('section-title')).toBeLessThan(
      out.indexOf('title-actions'),
    );
    expect(out).toContain('aria-label="Añadir"');
  });

  it('Group sin acciones conserva el título solo', () => {
    const out = html(() => <Group title="Grupo">x</Group>);
    expect(out).toContain('group-title');
    expect(out).not.toContain('title-actions');
  });

  it('Group con acciones, con y sin título', () => {
    const con = html(() => (
      <Group title="Grupo" actions={action()}>
        x
      </Group>
    ));
    expect(con).toContain('group-title');
    expect(con).toContain('title-actions');
    const sin = html(() => <Group actions={action()}>x</Group>);
    expect(sin).not.toContain('group-title');
    expect(sin).toContain('title-actions');
  });

  it('Group bare: título como SectionTitle, con y sin título/acciones', () => {
    const con = html(() => (
      <Group bare title="Sección" actions={action()}>
        x
      </Group>
    ));
    expect(con).toContain('data-bare');
    expect(con).toContain('section-title');
    expect(con).toContain('title-actions');
    expect(con).toContain('<h3');
    expect(con).not.toContain('group-title');
    const h2 = html(() => (
      <Group bare as="h2" title="Sección">
        x
      </Group>
    ));
    expect(h2).toContain('<h2');
    const solo = html(() => <Group bare>x</Group>);
    expect(solo).not.toContain('section-title');
    expect(solo).not.toContain('title-actions');
    const acc = html(() => (
      <Group bare actions={action()}>
        x
      </Group>
    ));
    expect(acc).toContain('title-actions');
  });

  it('Group bare anida bare y tarjeta sin mezclar la variante', () => {
    const out = html(() => (
      <Group bare title="Fuera">
        <Group bare title="Dentro">
          x
        </Group>
        <Group title="Tarjeta">y</Group>
      </Group>
    ));
    expect(out.match(/data-bare/g)?.length).toBe(2);
    expect(out.match(/data-part="group"/g)?.length).toBe(3);
    expect(out).toContain('group-title');
  });

  it('Group sin bare no cambia: tarjeta, sin data-bare ni section-title', () => {
    const out = html(() => (
      <Group title="Grupo" hint="Nota" as="h2">
        x
      </Group>
    ));
    expect(out).not.toContain('data-bare');
    expect(out).not.toContain('section-title');
    expect(out).toContain('<h3');
    expect(out).toContain('group-title');
    expect(out).toContain('group-hint');
  });
});

describe('useMediaQuery en servidor', () => {
  it('devuelve false, también con un accessor, sin tocar el DOM', () => {
    const out = renderToString(() => {
      const fixed = useMediaQuery('(max-width: 600px)');
      const reactive = useMediaQuery(() => '(max-width: 600px)');
      return `${fixed()}-${reactive()}`;
    });
    expect(out).toBe('false-false');
  });
});

describe('pantallas de ajustes', () => {
  const html = (render: () => JSX.Element) => renderToString(render);

  it('Row con aviso y flecha los deja dentro del área que se toca', () => {
    const out = html(() => (
      <Row
        leading={<svg />}
        leadingBox
        title="Conceptos"
        meta="3 por ordenar"
        chevron
        onClick={noop}
      />
    ));
    const button = out.slice(out.indexOf('<button'), out.indexOf('</button>'));
    expect(button).toContain('row-meta');
    expect(button).toContain('lucide-chevron-right');
    expect(button).toContain('leading--box');
  });

  it('Row sin esas props no dibuja aviso, flecha ni caja', () => {
    const out = html(() => <Row leading={<svg />} title="Fila" />);
    expect(out).not.toContain('row-meta');
    expect(out).not.toContain('chevron');
    expect(out).not.toContain('leading--box');
  });

  it('PageIntro sin título no deja un encabezado vacío', () => {
    const out = html(() => <PageIntro icon={() => <svg />} text="Ajustes" />);
    expect(out).toContain('Ajustes');
    expect(out).not.toContain('<h1');
  });
});
