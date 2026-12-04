import type { Page } from '../models/page';
import type { Product, ProductRequest } from '../models/product';
import type { ProductFilters } from '../models/productFilters';
import { httpClient } from './httpClient';

const BASE_PATH = '/api/products';
const PAGE_SIZE = 12;

export const productService = {
  search(filters: ProductFilters, signal?: AbortSignal): Promise<Page<Product>> {
    return httpClient.get<Page<Product>>(BASE_PATH, {
      signal,
      query: { ...filters, size: PAGE_SIZE },
    });
  },

  create(request: ProductRequest): Promise<Product> {
    return httpClient.post<Product>(BASE_PATH, request);
  },

  update(id: number, request: ProductRequest): Promise<Product> {
    return httpClient.put<Product>(`${BASE_PATH}/${id}`, request);
  },

  changeAvailability(id: number, available: boolean): Promise<Product> {
    return httpClient.patch<Product>(`${BASE_PATH}/${id}/availability`, { available });
  },

  remove(id: number): Promise<void> {
    return httpClient.delete(`${BASE_PATH}/${id}`);
  },
};
