import { Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useDebouncedValue } from '../../../hooks/useDebouncedValue';
import styles from './SearchInput.module.css';

interface SearchInputProps {
  value: string;
  placeholder?: string;
  onSearch: (value: string) => void;
}

/**
 * Search box that notifies changes only after the user stops typing.
 */
export function SearchInput({ value, placeholder = 'Buscar produtos, kits...', onSearch }: SearchInputProps) {
  const [text, setText] = useState(value);
  const debouncedText = useDebouncedValue(text.trim());
  const lastSubmittedRef = useRef(value);

  useEffect(() => {
    if (debouncedText !== lastSubmittedRef.current) {
      lastSubmittedRef.current = debouncedText;
      onSearch(debouncedText);
    }
  }, [debouncedText, onSearch]);

  useEffect(() => {
    if (value !== lastSubmittedRef.current) {
      lastSubmittedRef.current = value;
      setText(value);
    }
  }, [value]);

  return (
    <div className={styles.wrapper}>
      <Search className={styles.icon} size={18} aria-hidden="true" />
      <input
        type="search"
        className={styles.input}
        value={text}
        placeholder={placeholder}
        aria-label="Buscar"
        maxLength={100}
        onChange={(event) => setText(event.target.value)}
      />
      {text && (
        <button type="button" className={styles.clearButton} aria-label="Limpar busca" onClick={() => setText('')}>
          <X size={16} />
        </button>
      )}
    </div>
  );
}
