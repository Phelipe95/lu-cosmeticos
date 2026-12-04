import type { TextareaHTMLAttributes } from 'react';
import { FormField } from '../FormField/FormField';
import fieldStyles from '../FormField/FormField.module.css';

interface TextAreaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string;
  label: string;
  error?: string;
  hint?: string;
}

export function TextAreaField({ id, label, error, hint, ...textAreaProps }: TextAreaFieldProps) {
  return (
    <FormField id={id} label={label} error={error} hint={hint}>
      <textarea
        id={id}
        className={fieldStyles.control}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...textAreaProps}
      />
    </FormField>
  );
}
