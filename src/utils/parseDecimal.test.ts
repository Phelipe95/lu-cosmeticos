import { describe, expect, it } from 'vitest';
import { formatDecimalInput, parseDecimal } from './parseDecimal';

describe('parseDecimal', () => {
  it.each([
    ['89,90', 89.9],
    ['1.299,90', 1299.9],
    ['1299.90', 1299.9],
    ['R$ 49,5', 49.5],
    ['  10 ', 10],
  ])('parses "%s" as %d', (input, expected) => {
    expect(parseDecimal(input)).toBe(expected);
  });

  it.each(['', '   ', 'abc', '10,999', '-5', '1,2,3'])('returns null for invalid input "%s"', (input) => {
    expect(parseDecimal(input)).toBeNull();
  });
});

describe('formatDecimalInput', () => {
  it('formats numbers with comma and two decimals', () => {
    expect(formatDecimalInput(89.9)).toBe('89,90');
  });

  it('returns empty string for null', () => {
    expect(formatDecimalInput(null)).toBe('');
  });
});
