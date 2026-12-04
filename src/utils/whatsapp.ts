import { STORE_INFO } from '../config/storeInfo';
import type { Product } from '../models/product';
import { formatCurrency } from './formatCurrency';

const DEFAULT_MESSAGE = 'Olá, Lu! Vim pelo site e gostaria de mais informações. 💖';

export function buildWhatsAppLink(message: string = DEFAULT_MESSAGE): string {
  return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildProductOrderMessage(product: Pick<Product, 'name' | 'brand' | 'currentPrice'>): string {
  return `Olá, Lu! Vim pelo site e tenho interesse em: *${product.name}* (${product.brand.label}) - ${formatCurrency(product.currentPrice)}. Ainda está disponível? 💖`;
}
