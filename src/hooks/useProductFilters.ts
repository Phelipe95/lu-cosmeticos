import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { ProductFilters } from '../models/productFilters';
import { parseFilters, toSearchParams } from '../utils/productFiltersParams';

/**
 * Keeps product filters in the URL so filtered pages can be shared (e.g. "?campaign=dia-das-maes").
 */
export function useProductFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = useMemo(() => parseFilters(searchParams), [searchParams]);

  const updateFilters = useCallback(
    (changes: Partial<ProductFilters>) => {
      setSearchParams((current) => toSearchParams({ ...parseFilters(current), page: 0, ...changes }), {
        replace: true,
      });
    },
    [setSearchParams],
  );

  const clearFilters = useCallback(() => {
    setSearchParams(new URLSearchParams(), { replace: true });
  }, [setSearchParams]);

  return { filters, updateFilters, clearFilters };
}
