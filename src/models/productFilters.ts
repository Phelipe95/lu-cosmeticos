export interface ProductFilters {
  search: string;
  brand: string;
  category: string;
  gender: string;
  type: string;
  campaign: string;
  onSale: boolean;
  sort: string;
  page: number;
}

export const EMPTY_FILTERS: ProductFilters = {
  search: '',
  brand: '',
  category: '',
  gender: '',
  type: '',
  campaign: '',
  onSale: false,
  sort: '',
  page: 0,
};
