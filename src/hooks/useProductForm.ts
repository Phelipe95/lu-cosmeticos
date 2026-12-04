import { useState, type FormEvent } from 'react';
import type { Product } from '../models/product';
import { ApiError, getErrorMessage, type FieldErrors } from '../services/ApiError';
import { productService } from '../services/productService';
import {
  toFormValues,
  toProductRequest,
  validateProductForm,
  type ProductFormValues,
} from '../utils/productForm';

export function useProductForm(product: Product | null, onSaved: (product: Product) => void) {
  const [values, setValues] = useState<ProductFormValues>(() => toFormValues(product));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setField = <K extends keyof ProductFormValues>(field: K, value: ProductFormValues[K]) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors(({ [field]: _removed, ...remaining }) => remaining);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const validationErrors = validateProductForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const request = toProductRequest(values);
      const saved = product
        ? await productService.update(product.id, request)
        : await productService.create(request);
      onSaved(saved);
    } catch (error) {
      if (error instanceof ApiError) setErrors(error.fieldErrors);
      setFormError(getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return { values, errors, formError, isSubmitting, setField, submit };
}
