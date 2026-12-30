import { describe, expect, test } from 'vitest';
import { formatKsh } from './formatKsh';

describe('formatKsh', () => {
  test('puts KSh in front of the amount', () => {
    expect(formatKsh(450)).toBe('KSh 450');
  });

  test('groups thousands with commas', () => {
    expect(formatKsh(12500)).toBe('KSh 12,500');
  });
});
