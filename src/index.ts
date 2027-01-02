// ¿Qué usar para cada cosa? Ver COMPONENTES.md antes de crear nada nuevo.
// API pública del paquete. Cada componente es un default export en su carpeta;
// acá se re-exportan con nombre. Los estilos viajan con el componente
// (`.module.css`); los tokens se importan aparte: `@enrique/ui/tokens.css`.
// Regla: `X` es solo el control; `XRow` es FieldRow + X (ver README).

export { default as Button } from './components/actions/Button/Button';
export { default as IconButton } from './components/actions/IconButton/IconButton';
export { default as Menu } from './components/actions/Menu/Menu';
export type {
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuProps,
} from './components/actions/Menu/Menu.types';
export { default as StickyFooter } from './components/actions/StickyFooter/StickyFooter';
export type { StickyFooterProps } from './components/actions/StickyFooter/StickyFooter.types';
export { default as AttentionDot } from './components/content/AttentionDot/AttentionDot';
export type { AttentionDotProps } from './components/content/AttentionDot/AttentionDot.types';
export { default as Avatar } from './components/content/Avatar/Avatar';
export type { AvatarProps } from './components/content/Avatar/Avatar.types';
export { default as Collapsible } from './components/content/Collapsible/Collapsible';
export type { CollapsibleProps } from './components/content/Collapsible/Collapsible.types';
export { default as Dot } from './components/content/Dot/Dot';
export type {
  DotProps,
  DotSize,
  DotTone,
} from './components/content/Dot/Dot.types';
export { default as EmptyState } from './components/content/EmptyState/EmptyState';
export type { EmptyStateProps } from './components/content/EmptyState/EmptyState.types';
export { default as PageIntro } from './components/content/PageIntro/PageIntro';
export type { PageIntroProps } from './components/content/PageIntro/PageIntro.types';
export { default as QrCode } from './components/content/QrCode/QrCode';
export type { QrCodeProps } from './components/content/QrCode/QrCode.types';
export { default as SafeArea } from './components/content/SafeArea/SafeArea';
export type {
  SafeAreaProps,
  SafeEdge,
} from './components/content/SafeArea/SafeArea.types';
export { default as SectionTitle } from './components/content/SectionTitle/SectionTitle';
export type { SectionTitleProps } from './components/content/SectionTitle/SectionTitle.types';
export { default as GridItemSkeleton } from './components/content/Skeletons/GridItem/GridItemSkeleton';
export { default as RowSkeleton } from './components/content/Skeletons/Row/RowSkeleton';
export { default as Skeleton } from './components/content/Skeletons/Skeleton/Skeleton';
export type { SkeletonProps } from './components/content/Skeletons/Skeleton/Skeleton.types';
export { default as StatusChip } from './components/content/StatusChip/StatusChip';
export type {
  StatusChipProps,
  StatusChipTone,
} from './components/content/StatusChip/StatusChip.types';
export { default as TextMarquee } from './components/content/TextMarquee/TextMarquee';
export {
  createMarqueeGroup,
  type MarqueeGroup,
} from './components/content/TextMarquee/TextMarquee.hooks';
export { default as Checkbox } from './components/controls/Checkbox/Checkbox';
export type {
  CheckboxProps,
  CheckboxTone,
} from './components/controls/Checkbox/Checkbox.types';
export { default as Chip } from './components/controls/Chip/Chip';
export { default as ChipGroup } from './components/controls/ChipGroup/ChipGroup';
export type {
  ChipGroupProps,
  ChipOption,
} from './components/controls/ChipGroup/ChipGroup.types';
export { default as ColorPicker } from './components/controls/ColorPicker/ColorPicker';
export type {
  ColorOption,
  ColorPickerProps,
} from './components/controls/ColorPicker/ColorPicker.types';
export { default as FieldInput } from './components/controls/FieldInput/FieldInput';
export type { FieldInputProps } from './components/controls/FieldInput/FieldInput.types';
export { default as FileInput } from './components/controls/FileInput/FileInput';
export type {
  FileInputFile,
  FileInputProps,
} from './components/controls/FileInput/FileInput.types';
export { default as IconPicker } from './components/controls/IconPicker/IconPicker';
export type {
  IconOption,
  IconPickerProps,
} from './components/controls/IconPicker/IconPicker.types';
export { default as MoneyInput } from './components/controls/MoneyInput/MoneyInput';
export type { MoneyInputProps } from './components/controls/MoneyInput/MoneyInput.types';
export { groupDigits } from './components/controls/MoneyInput/MoneyInput.utils';
export { default as PickerInput } from './components/controls/PickerInput/PickerInput';
export type { PickerInputProps } from './components/controls/PickerInput/PickerInput.types';
export { default as QrScanner } from './components/controls/QrScanner/QrScanner';
export type { QrScannerProps } from './components/controls/QrScanner/QrScanner.types';
export { default as SearchInput } from './components/controls/SearchInput/SearchInput';
export { default as SegmentedControl } from './components/controls/SegmentedControl/SegmentedControl';
export type {
  SegmentedControlProps,
  SegmentedOption,
} from './components/controls/SegmentedControl/SegmentedControl.types';
export { default as Slider } from './components/controls/Slider/Slider';
export type { SliderProps } from './components/controls/Slider/Slider.types';
export { default as Switch } from './components/controls/Switch/Switch';
export type {
  SwitchProps,
  SwitchTone,
} from './components/controls/Switch/Switch.types';
export { default as TextArea } from './components/controls/TextArea/TextArea';
export type { TextAreaProps } from './components/controls/TextArea/TextArea.types';
export { default as CheckRow } from './components/fields/CheckRow/CheckRow';
export type { CheckRowProps } from './components/fields/CheckRow/CheckRow.types';
export { default as ChipsRow } from './components/fields/ChipsRow/ChipsRow';
export type { ChipsRowProps } from './components/fields/ChipsRow/ChipsRow.types';
export { default as ChoiceRow } from './components/fields/ChoiceRow/ChoiceRow';
export type { ChoiceRowProps } from './components/fields/ChoiceRow/ChoiceRow.types';
export { default as ColorRow } from './components/fields/ColorRow/ColorRow';
export type { ColorRowProps } from './components/fields/ColorRow/ColorRow.types';
export { default as FieldRow } from './components/fields/FieldRow/FieldRow';
export type {
  FieldRowAs,
  FieldRowProps,
} from './components/fields/FieldRow/FieldRow.types';
export { default as FileRow } from './components/fields/FileRow/FileRow';
export type { FileRowProps } from './components/fields/FileRow/FileRow.types';
export { default as Group } from './components/fields/Group/Group';
export type { GroupProps } from './components/fields/Group/Group.types';
export { default as HelperText } from './components/fields/HelperText/HelperText';
export type { HelperTextProps } from './components/fields/HelperText/HelperText.types';
export { default as IconRow } from './components/fields/IconRow/IconRow';
export type { IconRowProps } from './components/fields/IconRow/IconRow.types';
export { default as MoneyRow } from './components/fields/MoneyRow/MoneyRow';
export type { MoneyRowProps } from './components/fields/MoneyRow/MoneyRow.types';
export { default as PickerRow } from './components/fields/PickerRow/PickerRow';
export type { PickerRowProps } from './components/fields/PickerRow/PickerRow.types';
export { default as SegmentedRow } from './components/fields/SegmentedRow/SegmentedRow';
export type { SegmentedRowProps } from './components/fields/SegmentedRow/SegmentedRow.types';
export { default as SelectRow } from './components/fields/SelectRow/SelectRow';
export type { SelectRowProps } from './components/fields/SelectRow/SelectRow.types';
export { default as SliderRow } from './components/fields/SliderRow/SliderRow';
export type { SliderRowProps } from './components/fields/SliderRow/SliderRow.types';
export { default as SwitchRow } from './components/fields/SwitchRow/SwitchRow';
export type { SwitchRowProps } from './components/fields/SwitchRow/SwitchRow.types';
export { default as TextAreaRow } from './components/fields/TextAreaRow/TextAreaRow';
export type { TextAreaRowProps } from './components/fields/TextAreaRow/TextAreaRow.types';
export { default as TextRow } from './components/fields/TextRow/TextRow';
export type { TextRowProps } from './components/fields/TextRow/TextRow.types';
export { default as ConfirmDialog } from './components/layers/ConfirmDialog/ConfirmDialog';
export { default as DeviceSheet } from './components/layers/DeviceSheet/DeviceSheet';
export type {
  DeviceSheetProps,
  PairedStatus,
} from './components/layers/DeviceSheet/DeviceSheet.types';
export {
  describeDeviceStatus,
  deviceDot,
} from './components/layers/DeviceSheet/DeviceSheet.utils';
export { default as PairingSheet } from './components/layers/PairingSheet/PairingSheet';
export type {
  PairingFlowView,
  PairingResult,
  PairingSheetProps,
  PairingStep,
} from './components/layers/PairingSheet/PairingSheet.types';
export { default as SelectSheet } from './components/layers/SelectSheet/SelectSheet';
export type {
  SelectCreate,
  SelectGroup,
  SelectItem,
  SelectItemTone,
  SelectManage,
  SelectMode,
  SelectSelection,
  SelectSheetOptions,
  SelectSheetProps,
} from './components/layers/SelectSheet/SelectSheet.types';
export { default as Sheet } from './components/layers/Sheet/Sheet';
export type { SheetProps } from './components/layers/Sheet/Sheet.types';
export { default as Snackbar } from './components/layers/Snackbar/Snackbar';
export type {
  SnackbarAction,
  SnackbarProps,
  SnackbarTone,
} from './components/layers/Snackbar/Snackbar.types';
export { default as SnackbarOutlet } from './components/layers/Snackbar/SnackbarOutlet';
export { default as Toast } from './components/layers/Toast/Toast';
export {
  hideToast,
  showToast,
  type ToastTone,
} from './components/layers/Toast/Toast.store';
export { default as TooltipHost } from './components/layers/TooltipHost/TooltipHost';
export { default as GridItem } from './components/lists/GridItem/GridItem';
export { default as ItemGrid } from './components/lists/ItemGrid/ItemGrid';
export { default as ListRow } from './components/lists/ListRow/ListRow';
export { default as Row } from './components/lists/Row/Row';
export type { RowProps, RowTone } from './components/lists/Row/Row.types';
export { default as SwipeRow } from './components/lists/SwipeRow/SwipeRow';
export { default as NavBar } from './components/navigation/NavBar/NavBar';
export type {
  NavBarProps,
  NavBarTab,
} from './components/navigation/NavBar/NavBar.types';
export { default as PageTabs } from './components/navigation/PageTabs/PageTabs';
export type {
  PageTab,
  PageTabsProps,
} from './components/navigation/PageTabs/PageTabs.types';
export { default as ScreenHeader } from './components/navigation/ScreenHeader/ScreenHeader';
export type {
  ScreenHeaderProps,
  ScreenHeaderSize,
} from './components/navigation/ScreenHeader/ScreenHeader.types';
export { default as TabContent } from './components/navigation/TabContent/TabContent';
export type { TabContentProps } from './components/navigation/TabContent/TabContent.types';
export { default as Tabs } from './components/navigation/Tabs/Tabs';
export type {
  TabItem,
  TabsProps,
} from './components/navigation/Tabs/Tabs.types';
export { useAnimatedHeight } from './hooks/useAnimatedHeight/useAnimatedHeight';
export { useDebouncedValue } from './hooks/useDebouncedValue/useDebouncedValue';
export { useDrag } from './hooks/useDrag/useDrag';
export {
  type ElementSize,
  useElementSize,
} from './hooks/useElementSize/useElementSize';
export { useMediaQuery } from './hooks/useMediaQuery/useMediaQuery';
export { usePill } from './hooks/usePill/usePill';
export { usePolling } from './hooks/usePolling/usePolling';
export { useSlowLoading } from './hooks/useSlowLoading/useSlowLoading';
export { useTap } from './hooks/useTap/useTap';
export { default as OverlayProvider } from './overlay/OverlayProvider';
export { closeMs as sheetCloseMs } from './overlay/overlay.constants';
export type {
  ConfirmOptions,
  OverlayApi,
  SheetLayerProps,
  SnackbarHandle,
  SnackbarOptions,
} from './overlay/overlay.types';
export { useOverlay } from './overlay/useOverlay';
export { errorMessage } from './utils/errorMessage';
export { mapWithConcurrency } from './utils/mapWithConcurrency';
export {
  installPopoverPolyfill,
  isPopoverOpen,
} from './utils/popover.polyfill';
export { relativeTime } from './utils/relativeTime';
