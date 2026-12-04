import type { InputHTMLAttributes } from 'react';
import { FormField } from '../FormField/FormField';
import fieldStyles from '../FormField/FormField.module.css';

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  hideLabel?: boolean;
}

export function TextField({ id, label, error, hint, hideLabel, ...inputProps }: TextFieldProps) {
  return (
    <FormField id={id} label={label} error={error} hint={hint} hideLabel={hideLabel}>
      <input
        id={id}
        className={fieldStyles.control}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...inputProps}
      />
    </FormField>
  );
}
