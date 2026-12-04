import { ChevronLeft, ChevronRight } from 'lucide-react';
import { classNames } from '../../../utils/classNames';
import { buildPageItems } from '../../../utils/pagination';
import styles from './Pagination.module.css';

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav className={styles.pagination} aria-label="Paginação">
      <button
        type="button"
        className={styles.arrow}
        disabled={page === 0}
        aria-label="Página anterior"
        onClick={() => onPageChange(page - 1)}
      >
        <ChevronLeft size={18} />
      </button>

      <ol className={styles.pages}>
        {buildPageItems(page, totalPages).map((item, index) =>
          item === 'gap' ? (
            <li key={`gap-${index}`} className={styles.gap} aria-hidden="true">
              …
            </li>
          ) : (
            <li key={item}>
              <button
                type="button"
                className={classNames(styles.page, item === page && styles.current)}
                aria-current={item === page ? 'page' : undefined}
                aria-label={`Página ${item + 1}`}
                onClick={() => onPageChange(item)}
              >
                {item + 1}
              </button>
            </li>
          ),
        )}
      </ol>

      <button
        type="button"
        className={styles.arrow}
        disabled={page >= totalPages - 1}
        aria-label="Próxima página"
        onClick={() => onPageChange(page + 1)}
      >
        <ChevronRight size={18} />
      </button>
    </nav>
  );
}
