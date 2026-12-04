import type { Product, ProductRequest } from '../models/product';
import type { FieldErrors } from '../services/ApiError';
import { formatDecimalInput, parseDecimal } from './parseDecimal';

export interface ProductFormValues {
  name: string;
  description: string;
  brand: string;
  category: string;
  gender: string;
  type: string;
  price: string;
  salePrice: string;
  imageUrl: string | null;
  available: boolean;
  campaignIds: number[];
}

export const EMPTY_PRODUCT_FORM: ProductFormValues = {
  name: '',
  description: '',
  brand: '',
  category: '',
  gender: '',
  type: 'PRODUCT',
  price: '',
  salePrice: '',
  imageUrl: null,
  available: true,
  campaignIds: [],
};

const REQUIRED_FIELDS: Array<[keyof ProductFormValues, string]> = [
  ['name', 'Informe o nome.'],
  ['description', 'Informe a descrição.'],
  ['brand', 'Selecione a marca.'],
  ['category', 'Selecione a categoria.'],
  ['gender', 'Selecione o gênero.'],
  ['type', 'Selecione o tipo.'],
];

export function toFormValues(product: Product | null): ProductFormValues {
  if (!product) return EMPTY_PRODUCT_FORM;

  return {
    name: product.name,
    description: product.description,
    brand: product.brand.value,
    category: product.category.value,
    gender: product.gender.value,
    type: product.type.value,
    price: formatDecimalInput(product.price),
    salePrice: formatDecimalInput(product.salePrice),
    imageUrl: product.imageUrl,
    available: product.available,
    campaignIds: product.campaigns.map((campaign) => campaign.id),
  };
}

export function validateProductForm(values: ProductFormValues): FieldErrors {
  const errors: FieldErrors = {};

  REQUIRED_FIELDS.forEach(([field, message]) => {
    if (String(values[field]).trim() === '') errors[field] = message;
  });

  const price = parseDecimal(values.price);
  const salePrice = parseDecimal(values.salePrice);

  if (price === null || price <= 0) {
    errors.price = 'Informe um preço válido (ex: 89,90).';
  }
  if (values.salePrice.trim() !== '') {
    if (salePrice === null || salePrice <= 0) {
      errors.salePrice = 'Informe um preço promocional válido.';
    } else if (price !== null && salePrice >= price) {
      errors.salePrice = 'O preço promocional deve ser menor que o preço normal.';
    }
  }

  return errors;
}

export function toProductRequest(values: ProductFormValues): ProductRequest {
  return {
    name: values.name.trim(),
    description: values.description.trim(),
    brand: values.brand,
    category: values.category,
    gender: values.gender,
    type: values.type,
    price: parseDecimal(values.price) ?? 0,
    salePrice: parseDecimal(values.salePrice),
    imageUrl: values.imageUrl,
    available: values.available,
    campaignIds: values.campaignIds,
  };
}
