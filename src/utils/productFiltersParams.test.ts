import { describe, expect, it } from 'vitest';
import { EMPTY_FILTERS } from '../models/productFilters';
import { hasActiveFilters, parseFilters, toSearchParams } from './productFiltersParams';

describe('productFiltersParams', () => {
  it('parses filters from URL params', () => {
    const filters = parseFilters(new URLSearchParams('search=kit&brand=NATURA&campaign=natal&onSale=true&page=2'));

    expect(filters).toEqual({
      ...EMPTY_FILTERS,
      search: 'kit',
      brand: 'NATURA',
      campaign: 'natal',
      onSale: true,
      page: 2,
    });
  });

  it('ignores invalid page numbers', () => {
    expect(parseFilters(new URLSearchParams('page=-3')).page).toBe(0);
    expect(parseFilters(new URLSearchParams('page=abc')).page).toBe(0);
  });

  it('serializes only filled filters', () => {
    const params = toSearchParams({ ...EMPTY_FILTERS, type: 'KIT', onSale: true });

    expect(params.toString()).toBe('type=KIT&onSale=true');
  });

  it('round-trips filters', () => {
    const filters = { ...EMPTY_FILTERS, gender: 'FEMININE', sort: 'PRICE_ASC', page: 1 };

    expect(parseFilters(toSearchParams(filters))).toEqual(filters);
  });

  it('does not consider sorting or paging as active filters', () => {
    expect(hasActiveFilters({ ...EMPTY_FILTERS, sort: 'NAME', page: 3 })).toBe(false);
    expect(hasActiveFilters({ ...EMPTY_FILTERS, onSale: true })).toBe(true);
    expect(hasActiveFilters({ ...EMPTY_FILTERS, brand: 'AVON' })).toBe(true);
  });
});
