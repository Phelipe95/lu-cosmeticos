import { X } from 'lucide-react';
import type { CatalogOptions } from '../../../models/option';
import type { ProductFilters } from '../../../models/productFilters';
import { Button } from '../../ui/Button/Button';
import { SelectField } from '../../ui/SelectField/SelectField';
import { SearchInput } from '../SearchInput/SearchInput';
import styles from './CatalogFilters.module.css';

interface CatalogFiltersProps {
  filters: ProductFilters;
  options: CatalogOptions | null;
  canClear: boolean;
  onChange: (changes: Partial<ProductFilters>) => void;
  onClear: () => void;
}

export function CatalogFilters({ filters, options, canClear, onChange, onClear }: CatalogFiltersProps) {
  const selects = [
    { key: 'brand', label: 'Marca', placeholder: 'Marcas', options: options?.brands },
    { key: 'gender', label: 'Gênero', placeholder: 'Gêneros', options: options?.genders },
    { key: 'category', label: 'Categoria', placeholder: 'Categorias', options: options?.categories },
    { key: 'type', label: 'Tipo', placeholder: 'Produtos e kits', options: options?.types },
  ] as const;

  return (
    <div className={styles.filters} role="search">
      <div className={styles.search}>
        <SearchInput value={filters.search} onSearch={(search) => onChange({ search })} />
      </div>

      {selects.map((select) => (
        <SelectField
          key={select.key}
          id={`filter-${select.key}`}
          label={select.label}
          hideLabel
          value={filters[select.key]}
          placeholder={select.placeholder}
          options={select.options ?? []}
          onChange={(value) => onChange({ [select.key]: value })}
        />
      ))}

      <div className={styles.sort}>
        <SelectField
          id="filter-sort"
          label="Ordenar por"
          hideLabel
          value={filters.sort || options?.sorts[0]?.value || ''}
          options={options?.sorts ?? []}
          onChange={(sort) => onChange({ sort })}
        />
      </div>

      {canClear && (
        <Button variant="ghost" size="sm" className={styles.clear} icon={<X size={16} />} onClick={onClear}>
          Limpar filtros
        </Button>
      )}
    </div>
  );
}
