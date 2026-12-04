import { describe, expect, it } from 'vitest';
import { EMPTY_PRODUCT_FORM, toProductRequest, validateProductForm, type ProductFormValues } from './productForm';

const VALID_FORM: ProductFormValues = {
  ...EMPTY_PRODUCT_FORM,
  name: '  Kit Mimos  ',
  description: 'Kit com hidratante',
  brand: 'MIXED',
  category: 'BODY',
  gender: 'FEMININE',
  type: 'KIT',
  price: '149,90',
  salePrice: '129,90',
  campaignIds: [1, 2],
};

describe('validateProductForm', () => {
  it('accepts a valid form', () => {
    expect(validateProductForm(VALID_FORM)).toEqual({});
  });

  it('requires mandatory fields', () => {
    const errors = validateProductForm(EMPTY_PRODUCT_FORM);

    expect(Object.keys(errors)).toEqual(
      expect.arrayContaining(['name', 'description', 'brand', 'category', 'gender', 'price']),
    );
  });

  it('rejects sale price greater than or equal to price', () => {
    expect(validateProductForm({ ...VALID_FORM, salePrice: '149,90' }).salePrice).toBeDefined();
    expect(validateProductForm({ ...VALID_FORM, salePrice: '200' }).salePrice).toBeDefined();
  });

  it('rejects invalid price formats', () => {
    expect(validateProductForm({ ...VALID_FORM, price: 'abc' }).price).toBeDefined();
    expect(validateProductForm({ ...VALID_FORM, price: '0' }).price).toBeDefined();
  });
});

describe('toProductRequest', () => {
  it('converts form values to API request', () => {
    expect(toProductRequest(VALID_FORM)).toEqual({
      name: 'Kit Mimos',
      description: 'Kit com hidratante',
      brand: 'MIXED',
      category: 'BODY',
      gender: 'FEMININE',
      type: 'KIT',
      price: 149.9,
      salePrice: 129.9,
      imageUrl: null,
      available: true,
      campaignIds: [1, 2],
    });
  });

  it('sends null sale price when empty', () => {
    expect(toProductRequest({ ...VALID_FORM, salePrice: '' }).salePrice).toBeNull();
  });
});
