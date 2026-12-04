import type { SelectHTMLAttributes } from 'react';
import type { Option } from '../../../models/option';
import { FormField } from '../FormField/FormField';
import fieldStyles from '../FormField/FormField.module.css';

interface SelectFieldProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
  id: string;
  label: string;
  options: Option[];
  placeholder?: string;
  error?: string;
  hideLabel?: boolean;
  onChange: (value: string) => void;
}

export function SelectField({
  id,
  label,
  options,
  placeholder,
  error,
  hideLabel,
  onChange,
  ...selectProps
}: SelectFieldProps) {
  return (
    <FormField id={id} label={label} error={error} hideLabel={hideLabel}>
      <select
        id={id}
        className={fieldStyles.control}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        {...selectProps}
      >
        {placeholder !== undefined && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FormField>
  );
}
