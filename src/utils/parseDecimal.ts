/**
 * Parses user-typed decimal values accepting Brazilian format ("1.299,90") or dot decimals ("1299.90").
 * Returns null when the text is empty or not a valid number.
 */
export function parseDecimal(text: string): number | null {
  const trimmed = text.trim().replace(/^R\$\s*/, '');
  if (!trimmed) return null;

  const normalized = trimmed.includes(',') ? trimmed.replace(/\./g, '').replace(',', '.') : trimmed;
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null;

  return Number(normalized);
}

export function formatDecimalInput(value: number | null): string {
  return value === null ? '' : value.toFixed(2).replace('.', ',');
}
