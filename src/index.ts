// ¿Qué usar para cada cosa? Ver COMPONENTES.md antes de crear nada nuevo.
// API pública del paquete. Cada componente es un default export en su carpeta;
// acá se re-exportan con nombre. Los estilos viajan con el componente
// (`.module.css`); los tokens se importan aparte: `@enrique/ui/tokens.css`.
// Regla: `X` es solo el control; `XRow` es FieldRow + X (ver README).
export { default as Avatar } from './components/Avatar/Avatar';
export type { AvatarProps } from './components/Avatar/Avatar.types';
export { default as Button } from './components/Button/Button';
export { default as Checkbox } from './components/Checkbox/Checkbox';
export type {
  CheckboxProps,
  CheckboxTone,
} from './components/Checkbox/Checkbox.types';
export { default as CheckRow } from './components/CheckRow/CheckRow';
export type { CheckRowProps } from './components/CheckRow/CheckRow.types';
export { default as Chip } from './components/Chip/Chip';
export { default as ChipGroup } from './components/ChipGroup/ChipGroup';
export type {
  ChipGroupProps,
  ChipOption,
} from './components/ChipGroup/ChipGroup.types';
export { default as ChipsRow } from './components/ChipsRow/ChipsRow';
export type { ChipsRowProps } from './components/ChipsRow/ChipsRow.types';
export { default as Collapsible } from './components/Collapsible/Collapsible';
export type { CollapsibleProps } from './components/Collapsible/Collapsible.types';
export { default as ColorPicker } from './components/ColorPicker/ColorPicker';
export type {
  ColorOption,
  ColorPickerProps,
} from './components/ColorPicker/ColorPicker.types';
export { default as ColorRow } from './components/ColorRow/ColorRow';
export type { ColorRowProps } from './components/ColorRow/ColorRow.types';
export { default as ConfirmDialog } from './components/ConfirmDialog/ConfirmDialog';
export { default as EmptyState } from './components/EmptyState/EmptyState';
export type { EmptyStateProps } from './components/EmptyState/EmptyState.types';
export { default as FieldInput } from './components/FieldInput/FieldInput';
export type { FieldInputProps } from './components/FieldInput/FieldInput.types';
export { default as FieldRow } from './components/FieldRow/FieldRow';
export type {
  FieldRowAs,
  FieldRowProps,
} from './components/FieldRow/FieldRow.types';
export { default as FileInput } from './components/FileInput/FileInput';
export type {
  FileInputFile,
  FileInputProps,
} from './components/FileInput/FileInput.types';
export { default as FileRow } from './components/FileRow/FileRow';
export type { FileRowProps } from './components/FileRow/FileRow.types';
export { default as GridItem } from './components/GridItem/GridItem';
export { default as Group } from './components/Group/Group';
export type { GroupProps } from './components/Group/Group.types';
export { default as HelperText } from './components/HelperText/HelperText';
export type { HelperTextProps } from './components/HelperText/HelperText.types';
export { default as IconButton } from './components/IconButton/IconButton';
export { default as IconPicker } from './components/IconPicker/IconPicker';
export type {
  IconOption,
  IconPickerProps,
} from './components/IconPicker/IconPicker.types';
export { default as IconRow } from './components/IconRow/IconRow';
export type { IconRowProps } from './components/IconRow/IconRow.types';
export { default as ItemGrid } from './components/ItemGrid/ItemGrid';
export { default as ListRow } from './components/ListRow/ListRow';
export { default as Menu } from './components/Menu/Menu';
export type {
  MenuGroup,
  MenuItem,
  MenuProps,
} from './components/Menu/Menu.types';
export { default as NavBar } from './components/NavBar/NavBar';
export type {
  NavBarProps,
  NavBarTab,
} from './components/NavBar/NavBar.types';
export { default as PageTabs } from './components/PageTabs/PageTabs';
export type {
  PageTab,
  PageTabsProps,
} from './components/PageTabs/PageTabs.types';
export { default as PickerInput } from './components/PickerInput/PickerInput';
export type { PickerInputProps } from './components/PickerInput/PickerInput.types';
export { default as PickerRow } from './components/PickerRow/PickerRow';
export type { PickerRowProps } from './components/PickerRow/PickerRow.types';
export { default as Row } from './components/Row/Row';
export type { RowProps, RowTone } from './components/Row/Row.types';
export { default as ScreenHeader } from './components/ScreenHeader/ScreenHeader';
export type {
  ScreenHeaderProps,
  ScreenHeaderSize,
} from './components/ScreenHeader/ScreenHeader.types';
export { default as SearchInput } from './components/SearchInput/SearchInput';
export { default as SectionTitle } from './components/SectionTitle/SectionTitle';
export type { SectionTitleProps } from './components/SectionTitle/SectionTitle.types';
export { default as SegmentedControl } from './components/SegmentedControl/SegmentedControl';
export type {
  SegmentedControlProps,
  SegmentedOption,
} from './components/SegmentedControl/SegmentedControl.types';
export { default as SegmentedRow } from './components/SegmentedRow/SegmentedRow';
export type { SegmentedRowProps } from './components/SegmentedRow/SegmentedRow.types';
export { default as SelectRow } from './components/SelectRow/SelectRow';
export type { SelectRowProps } from './components/SelectRow/SelectRow.types';
export { default as SelectSheet } from './components/SelectSheet/SelectSheet';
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
} from './components/SelectSheet/SelectSheet.types';
export { default as Sheet } from './components/Sheet/Sheet';
export type { SheetProps } from './components/Sheet/Sheet.types';
export { default as GridItemSkeleton } from './components/Skeletons/GridItem/GridItemSkeleton';
export { default as RowSkeleton } from './components/Skeletons/Row/RowSkeleton';
export { default as Skeleton } from './components/Skeletons/Skeleton/Skeleton';
export type { SkeletonProps } from './components/Skeletons/Skeleton/Skeleton.types';
export { default as Slider } from './components/Slider/Slider';
export type { SliderProps } from './components/Slider/Slider.types';
export { default as SliderRow } from './components/SliderRow/SliderRow';
export type { SliderRowProps } from './components/SliderRow/SliderRow.types';
export { default as Snackbar } from './components/Snackbar/Snackbar';
export type {
  SnackbarAction,
  SnackbarProps,
  SnackbarTone,
} from './components/Snackbar/Snackbar.types';
export { default as StatusChip } from './components/StatusChip/StatusChip';
export type {
  StatusChipProps,
  StatusChipTone,
} from './components/StatusChip/StatusChip.types';
export { default as SwipeRow } from './components/SwipeRow/SwipeRow';
export { default as Switch } from './components/Switch/Switch';
export type {
  SwitchProps,
  SwitchTone,
} from './components/Switch/Switch.types';
export { default as SwitchRow } from './components/SwitchRow/SwitchRow';
export type { SwitchRowProps } from './components/SwitchRow/SwitchRow.types';
export { default as TabContent } from './components/TabContent/TabContent';
export type { TabContentProps } from './components/TabContent/TabContent.types';
export { default as Tabs } from './components/Tabs/Tabs';
export type { TabItem, TabsProps } from './components/Tabs/Tabs.types';
export { default as TextArea } from './components/TextArea/TextArea';
export type { TextAreaProps } from './components/TextArea/TextArea.types';
export { default as TextAreaRow } from './components/TextAreaRow/TextAreaRow';
export type { TextAreaRowProps } from './components/TextAreaRow/TextAreaRow.types';
export { default as TextMarquee } from './components/TextMarquee/TextMarquee';
export {
  createMarqueeGroup,
  type MarqueeGroup,
} from './components/TextMarquee/TextMarquee.hooks';
export { default as TextRow } from './components/TextRow/TextRow';
export type { TextRowProps } from './components/TextRow/TextRow.types';
export { default as Toast } from './components/Toast/Toast';
export {
  hideToast,
  showToast,
  type ToastTone,
} from './components/Toast/Toast.store';
export { default as TooltipHost } from './components/TooltipHost/TooltipHost';
export { useAnimatedHeight } from './hooks/useAnimatedHeight/useAnimatedHeight';
export { useDebouncedValue } from './hooks/useDebouncedValue/useDebouncedValue';
export { useDrag } from './hooks/useDrag/useDrag';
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
export { default as SnackbarOutlet } from './overlay/SnackbarOutlet';
export { useOverlay } from './overlay/useOverlay';
export { errorMessage } from './utils/errorMessage';
export { mapWithConcurrency } from './utils/mapWithConcurrency';
export { relativeTime } from './utils/relativeTime';
