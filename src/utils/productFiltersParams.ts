import { EMPTY_FILTERS, type ProductFilters } from '../models/productFilters';

type TextFilterKey = Exclude<keyof ProductFilters, 'onSale' | 'page'>;

const TEXT_FILTER_KEYS: TextFilterKey[] = ['search', 'brand', 'category', 'gender', 'type', 'campaign', 'sort'];

export function parseFilters(params: URLSearchParams): ProductFilters {
  const filters: ProductFilters = { ...EMPTY_FILTERS };
  TEXT_FILTER_KEYS.forEach((key) => {
    filters[key] = params.get(key)?.trim() ?? '';
  });
  filters.onSale = params.get('onSale') === 'true';

  const page = Number(params.get('page'));
  filters.page = Number.isInteger(page) && page > 0 ? page : 0;
  return filters;
}

export function toSearchParams(filters: ProductFilters): URLSearchParams {
  const params = new URLSearchParams();
  TEXT_FILTER_KEYS.forEach((key) => {
    if (filters[key]) params.set(key, filters[key]);
  });
  if (filters.onSale) params.set('onSale', 'true');
  if (filters.page > 0) params.set('page', String(filters.page));
  return params;
}

export function hasActiveFilters(filters: ProductFilters): boolean {
  return TEXT_FILTER_KEYS.some((key) => key !== 'sort' && filters[key] !== '') || filters.onSale;
}
