import type { FilePickerFile } from '../../../src';

export interface FormValues {
  name: string;
  amount: string;
  description: string;
  quantity: string;
  url: string;
  date: string;
  time: string;
  period: '' | 'day' | 'week' | 'month';
  person: string[];
  tags: string[];
  topic: string[];
  color: string;
  icon: string;
  level: number | undefined;
  file: FilePickerFile | null;
  interests: string[];
  notify: boolean;
  accepted: boolean;
}

export type FormErrors = Partial<Record<keyof FormValues, string>>;
