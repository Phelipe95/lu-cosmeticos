import { useCallback, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { BrandRibbon } from '../../components/catalog/BrandRibbon/BrandRibbon';
import { CampaignChips } from '../../components/catalog/CampaignChips/CampaignChips';
import { CatalogFilters } from '../../components/catalog/CatalogFilters/CatalogFilters';
import { Hero } from '../../components/catalog/Hero/Hero';
import { ProductResults } from '../../components/catalog/ProductResults/ProductResults';
import { useCampaigns } from '../../hooks/useCampaigns';
import { useCatalogOptions } from '../../hooks/useCatalogOptions';
import { useProductFilters } from '../../hooks/useProductFilters';
import { useProducts } from '../../hooks/useProducts';
import { KIT_TYPE } from '../../models/product';
import { hasActiveFilters } from '../../utils/productFiltersParams';
import styles from './CatalogPage.module.css';

const CATALOG_ANCHOR = 'catalogo';

export function CatalogPage() {
  const { filters, updateFilters, clearFilters } = useProductFilters();
  const products = useProducts(filters);
  const catalogOptions = useCatalogOptions();
  const campaigns = useCampaigns(true);
  const catalogRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const isFiltered = hasActiveFilters(filters);

  const scrollToCatalog = useCallback(() => catalogRef.current?.scrollIntoView({ behavior: 'smooth' }), []);

  useEffect(() => {
    if (location.hash === `#${CATALOG_ANCHOR}`) {
      scrollToCatalog();
    }
  }, [location.key, location.hash, scrollToCatalog]);

  const handleExploreKits = () => {
    updateFilters({ type: KIT_TYPE });
    scrollToCatalog();
  };

  const handlePageChange = (page: number) => {
    updateFilters({ page });
    scrollToCatalog();
  };

  return (
    <>
      <Hero onExploreCatalog={scrollToCatalog} onExploreKits={handleExploreKits} />
      <BrandRibbon />

      <section ref={catalogRef} id={CATALOG_ANCHOR} className={`container ${styles.catalog}`}>
        <header className={styles.header}>
          <span className="eyebrow">Catálogo</span>
          <h2 className={styles.title}>
            Escolha seu <em className={styles.highlight}>mimo</em>
          </h2>
          <p className={styles.subtitle}>Encontrou o que queria? É só tocar em “Pedir” e finalizar com a Lu no WhatsApp.</p>
        </header>

        <CampaignChips
          campaigns={campaigns.data ?? []}
          selectedCampaign={filters.campaign}
          onSale={filters.onSale}
          onSelectCampaign={(campaign) => updateFilters({ campaign })}
          onToggleSale={() => updateFilters({ onSale: !filters.onSale })}
          onShowAll={() => updateFilters({ campaign: '', onSale: false })}
        />

        <CatalogFilters
          filters={filters}
          options={catalogOptions.data}
          canClear={isFiltered}
          onChange={updateFilters}
          onClear={clearFilters}
        />

        <ProductResults
          result={products}
          hasFilters={isFiltered}
          onPageChange={handlePageChange}
          onClearFilters={clearFilters}
        />
      </section>
    </>
  );
}
