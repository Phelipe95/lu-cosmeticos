import { describe, expect, it } from 'vitest';
import { buildProductOrderMessage, buildWhatsAppLink } from './whatsapp';

describe('whatsapp', () => {
  it('builds a wa.me link with the store number and encoded message', () => {
    expect(buildWhatsAppLink('Olá & tudo bem?')).toBe('https://wa.me/5585987220427?text=Ol%C3%A1%20%26%20tudo%20bem%3F');
  });

  it('builds an order message with product name, brand and price', () => {
    const message = buildProductOrderMessage({
      name: 'Kit Natal',
      brand: { value: 'NATURA', label: 'Natura' },
      currentPrice: 249.9,
    });

    expect(message).toContain('*Kit Natal*');
    expect(message).toContain('(Natura)');
    expect(message).toMatch(/R\$\s249,90/);
  });
});
