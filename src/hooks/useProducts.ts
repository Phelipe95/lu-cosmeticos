import type { ProductFilters } from '../models/productFilters';
import { productService } from '../services/productService';
import { useAsync } from './useAsync';

export function useProducts(filters: ProductFilters) {
  const filtersKey = JSON.stringify(filters);
  return useAsync((signal) => productService.search(filters, signal), [filtersKey]);
}
