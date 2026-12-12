import { describe, expect, it } from 'bun:test';
import { formatSize } from './FilePicker.utils';

describe('formatSize', () => {
  it('bytes, KB, MB y GB con coma decimal', () => {
    expect(formatSize(512)).toBe('512 B');
    expect(formatSize(1536)).toBe('1,5 KB');
    expect(formatSize(1234567)).toBe('1,2 MB');
    expect(formatSize(20 * 1024 * 1024)).toBe('20 MB');
    expect(formatSize(3 * 1024 ** 3)).toBe('3,0 GB');
  });

  it('valores inválidos dan vacío', () => {
    expect(formatSize(-1)).toBe('');
    expect(formatSize(Number.NaN)).toBe('');
  });
});
