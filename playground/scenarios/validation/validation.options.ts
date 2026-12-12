import Apple from 'lucide-solid/icons/apple';
import Bed from 'lucide-solid/icons/bed';
import Bell from 'lucide-solid/icons/bell';
import BookOpen from 'lucide-solid/icons/book-open';
import Brain from 'lucide-solid/icons/brain';
import CalendarDays from 'lucide-solid/icons/calendar-days';
import CalendarRange from 'lucide-solid/icons/calendar-range';
import Camera from 'lucide-solid/icons/camera';
import Cloud from 'lucide-solid/icons/cloud';
import Coffee from 'lucide-solid/icons/coffee';
import Droplet from 'lucide-solid/icons/droplet';
import Dumbbell from 'lucide-solid/icons/dumbbell';
import Flame from 'lucide-solid/icons/flame';
import Flower from 'lucide-solid/icons/flower';
import Footprints from 'lucide-solid/icons/footprints';
import Gift from 'lucide-solid/icons/gift';
import Heart from 'lucide-solid/icons/heart';
import Key from 'lucide-solid/icons/key';
import Leaf from 'lucide-solid/icons/leaf';
import Moon from 'lucide-solid/icons/moon';
import Pill from 'lucide-solid/icons/pill';
import Star from 'lucide-solid/icons/star';
import Sun from 'lucide-solid/icons/sun';
import User from 'lucide-solid/icons/user';
import Zap from 'lucide-solid/icons/zap';
import type {
  ChipOption,
  ColorOption,
  IconOption,
  SegmentedOption,
  SelectGroup,
  SelectItem,
} from '../../../src';
import type { FormValues } from './validation.types';

export const PERIODS: SegmentedOption<FormValues['period']>[] = [
  { id: 'day', name: 'Día', icon: Sun },
  { id: 'week', name: 'Semana', icon: CalendarRange },
  { id: 'month', name: 'Mes', icon: CalendarDays },
];

export const PEOPLE: SelectItem[] = [
  { id: 'ana', title: 'Ana Ejemplo', icon: User },
  { id: 'luz', title: 'Luz Espejo', icon: User },
  { id: 'tomas', title: 'Tomás Prueba', icon: User },
];

export const TAGS: SelectItem[] = [
  { id: 'urgente', title: 'Urgente', tone: 'danger' },
  { id: 'salud', title: 'Salud', tone: 'success' },
  { id: 'pendiente', title: 'Pendiente', tone: 'warning' },
  { id: 'casa', title: 'Casa', tone: 'muted' },
];

export const TOPICS: SelectItem[] = [
  { id: 'agua', title: 'Agua', groupId: 'services' },
  { id: 'luz', title: 'Luz', groupId: 'services' },
  { id: 'gas', title: 'Gas', groupId: 'services' },
  { id: 'musica', title: 'Música', groupId: 'leisure' },
  { id: 'cine', title: 'Cine', groupId: 'leisure' },
  { id: 'lectura', title: 'Lectura', groupId: 'leisure' },
];

export const TOPIC_GROUPS: SelectGroup[] = [
  { id: 'services', title: 'Servicios' },
  { id: 'leisure', title: 'Ocio' },
];

export const COLORS: ColorOption[] = [
  { id: 'rojo', color: '#e5484d', name: 'Rojo' },
  { id: 'naranja', color: '#f76b15', name: 'Naranja' },
  { id: 'verde', color: '#30a46c', name: 'Verde' },
  { id: 'azul', color: '#3e63dd', name: 'Azul' },
  { id: 'violeta', color: '#8e4ec6', name: 'Violeta' },
  { id: 'amarillo', color: '#f5c518', name: 'Amarillo' },
  { id: 'lima', color: '#8db600', name: 'Lima' },
  { id: 'turquesa', color: '#12a594', name: 'Turquesa' },
  { id: 'celeste', color: '#00a2c7', name: 'Celeste' },
  { id: 'indigo', color: '#5b5bd6', name: 'Índigo' },
  { id: 'fucsia', color: '#d6409f', name: 'Fucsia' },
  { id: 'rosa', color: '#e93d82', name: 'Rosa' },
  { id: 'cafe', color: '#ad7f58', name: 'Café' },
  { id: 'gris', color: '#8b8d98', name: 'Gris' },
  { id: 'pizarra', color: '#5f6b7a', name: 'Pizarra' },
];

export const ICONS: IconOption[] = [
  { id: 'estrella', icon: Star, name: 'Estrella' },
  { id: 'corazon', icon: Heart, name: 'Corazón' },
  { id: 'hoja', icon: Leaf, name: 'Hoja' },
  { id: 'rayo', icon: Zap, name: 'Rayo' },
  { id: 'luna', icon: Moon, name: 'Luna' },
  { id: 'campana', icon: Bell, name: 'Campana' },
  { id: 'manzana', icon: Apple, name: 'Manzana' },
  { id: 'cama', icon: Bed, name: 'Cama' },
  { id: 'pasos', icon: Footprints, name: 'Pasos' },
  { id: 'libro', icon: BookOpen, name: 'Libro' },
  { id: 'mente', icon: Brain, name: 'Mente' },
  { id: 'camara', icon: Camera, name: 'Cámara' },
  { id: 'nube', icon: Cloud, name: 'Nube' },
  { id: 'cafe', icon: Coffee, name: 'Café' },
  { id: 'agua', icon: Droplet, name: 'Agua' },
  { id: 'pesas', icon: Dumbbell, name: 'Pesas' },
  { id: 'fuego', icon: Flame, name: 'Fuego' },
  { id: 'flor', icon: Flower, name: 'Flor' },
  { id: 'regalo', icon: Gift, name: 'Regalo' },
  { id: 'llave', icon: Key, name: 'Llave' },
  { id: 'pastilla', icon: Pill, name: 'Pastilla' },
];

export const INTERESTS: ChipOption[] = [
  { id: 'musica', name: 'Música', icon: Bell },
  { id: 'lectura', name: 'Lectura' },
  { id: 'deporte', name: 'Deporte', icon: Zap },
  { id: 'cocina', name: 'Cocina' },
];
