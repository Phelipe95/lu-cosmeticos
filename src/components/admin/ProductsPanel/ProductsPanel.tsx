import { Plus } from 'lucide-react';
import { useState } from 'react';
import { useAsyncAction } from '../../../hooks/useAsyncAction';
import { useCampaigns } from '../../../hooks/useCampaigns';
import { useCatalogOptions } from '../../../hooks/useCatalogOptions';
import { useProductFilters } from '../../../hooks/useProductFilters';
import { useProducts } from '../../../hooks/useProducts';
import type { Product } from '../../../models/product';
import { productService } from '../../../services/productService';
import { SearchInput } from '../../catalog/SearchInput/SearchInput';
import { Alert } from '../../ui/Alert/Alert';
import { Button } from '../../ui/Button/Button';
import { Modal } from '../../ui/Modal/Modal';
import { Pagination } from '../../ui/Pagination/Pagination';
import { StatusMessage } from '../../ui/StatusMessage/StatusMessage';
import { AdminProductRow } from '../AdminProductRow/AdminProductRow';
import { ProductForm } from '../ProductForm/ProductForm';
import styles from './ProductsPanel.module.css';

interface EditorState {
  product: Product | null;
}

export function ProductsPanel() {
  const { filters, updateFilters } = useProductFilters();
  const products = useProducts(filters);
  const catalogOptions = useCatalogOptions();
  const campaigns = useCampaigns(false);
  const { run, isRunning, feedback, setFeedback } = useAsyncAction();
  const [editor, setEditor] = useState<EditorState | null>(null);

  const page = products.data;

  const handleSaved = (product: Product) => {
    setEditor(null);
    setFeedback({ variant: 'success', message: `"${product.name}" salvo com sucesso!` });
    products.reload();
  };

  const handleDelete = async (product: Product) => {
    if (!window.confirm(`Deseja realmente excluir "${product.name}"?`)) return;
    if (await run(() => productService.remove(product.id), 'Produto excluído.')) products.reload();
  };

  const handleToggleAvailability = async (product: Product) => {
    if (await run(() => productService.changeAvailability(product.id, !product.available))) products.reload();
  };

  return (
    <section className={styles.panel}>
      <div className={styles.toolbar}>
        <div className={styles.search}>
          <SearchInput value={filters.search} onSearch={(search) => updateFilters({ search })} />
        </div>
        <Button icon={<Plus size={18} />} onClick={() => setEditor({ product: null })} disabled={!catalogOptions.data}>
          Novo produto ou kit
        </Button>
      </div>

      {feedback && <Alert variant={feedback.variant}>{feedback.message}</Alert>}

      {products.error && <StatusMessage variant="error" title="Erro ao carregar produtos" description={products.error} />}
      {!page && !products.error && <StatusMessage variant="loading" title="Carregando..." />}
      {page?.content.length === 0 && (
        <StatusMessage variant="empty" title="Nenhum produto encontrado" description="Cadastre seu primeiro produto ou kit!" />
      )}

      {page && page.content.length > 0 && (
        <>
          <p className={styles.count}>{page.totalElements} cadastrado(s)</p>
          <div className={styles.list}>
            {page.content.map((product) => (
              <AdminProductRow
                key={product.id}
                product={product}
                disabled={isRunning}
                onEdit={(selected) => setEditor({ product: selected })}
                onDelete={handleDelete}
                onToggleAvailability={handleToggleAvailability}
              />
            ))}
          </div>
          <Pagination page={page.page} totalPages={page.totalPages} onPageChange={(newPage) => updateFilters({ page: newPage })} />
        </>
      )}

      <Modal
        title={editor?.product ? 'Editar produto' : 'Novo produto ou kit'}
        isOpen={editor !== null}
        onClose={() => setEditor(null)}
      >
        {editor && catalogOptions.data && (
          <ProductForm
            product={editor.product}
            options={catalogOptions.data}
            campaigns={campaigns.data ?? []}
            onSaved={handleSaved}
            onCancel={() => setEditor(null)}
          />
        )}
      </Modal>
    </section>
  );
}
