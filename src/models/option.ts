export interface Option {
  value: string;
  label: string;
}

export interface CatalogOptions {
  brands: Option[];
  categories: Option[];
  genders: Option[];
  types: Option[];
  sorts: Option[];
}
