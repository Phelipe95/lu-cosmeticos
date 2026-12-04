import type { AsyncResult } from '../../../hooks/useAsync';
import type { Page } from '../../../models/page';
import type { Product } from '../../../models/product';
import { Button } from '../../ui/Button/Button';
import { Pagination } from '../../ui/Pagination/Pagination';
import { StatusMessage } from '../../ui/StatusMessage/StatusMessage';
import { ProductGrid } from '../ProductGrid/ProductGrid';
import styles from './ProductResults.module.css';

interface ProductResultsProps {
  result: AsyncResult<Page<Product>>;
  hasFilters: boolean;
  onPageChange: (page: number) => void;
  onClearFilters: () => void;
}

export function ProductResults({ result, hasFilters, onPageChange, onClearFilters }: ProductResultsProps) {
  const { data: page, error, isLoading, reload } = result;

  if (error) {
    return (
      <StatusMessage
        variant="error"
        title="Ops! Não conseguimos carregar os produtos."
        description={error}
        action={<Button onClick={reload}>Tentar novamente</Button>}
      />
    );
  }

  if (!page) {
    return <StatusMessage variant="loading" title="Carregando produtos..." />;
  }

  if (page.content.length === 0) {
    return (
      <StatusMessage
        variant="empty"
        title="Nenhum produto encontrado"
        description={
          hasFilters
            ? 'Tente outros filtros ou fale com a Lu: ela pode conseguir o que você procura!'
            : 'Em breve teremos novidades por aqui.'
        }
        action={hasFilters && <Button variant="secondary" onClick={onClearFilters}>Limpar filtros</Button>}
      />
    );
  }

  return (
    <div className={isLoading ? styles.loading : undefined} aria-busy={isLoading}>
      <p className={styles.count}>
        {page.totalElements} {page.totalElements === 1 ? 'item encontrado' : 'itens encontrados'}
      </p>
      <ProductGrid products={page.content} />
      <Pagination page={page.page} totalPages={page.totalPages} onPageChange={onPageChange} />
    </div>
  );
}
