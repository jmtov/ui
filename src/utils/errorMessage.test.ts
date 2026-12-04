import { describe, expect, test } from 'bun:test';
import { errorMessage } from './errorMessage';

describe('errorMessage', () => {
  test('de un Error, su mensaje', () => {
    expect(errorMessage(new Error('sin red'))).toBe('sin red');
  });

  test('de cualquier otra cosa, su texto', () => {
    expect(errorMessage('falló')).toBe('falló');
    expect(errorMessage(404)).toBe('404');
    expect(errorMessage(undefined)).toBe('undefined');
  });
});
