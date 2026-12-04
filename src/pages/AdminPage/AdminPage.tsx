import { Heart, Package } from 'lucide-react';
import { useState } from 'react';
import { CampaignsPanel } from '../../components/admin/CampaignsPanel/CampaignsPanel';
import { LoginForm } from '../../components/admin/LoginForm/LoginForm';
import { ProductsPanel } from '../../components/admin/ProductsPanel/ProductsPanel';
import { Chip } from '../../components/ui/Chip/Chip';
import { useAuth } from '../../hooks/useAuth';
import styles from './AdminPage.module.css';

const TABS = [
  { id: 'products', label: 'Produtos e kits', icon: <Package size={16} /> },
  { id: 'campaigns', label: 'Promoções', icon: <Heart size={16} /> },
] as const;

type TabId = (typeof TABS)[number]['id'];

export function AdminPage() {
  const { isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState<TabId>('products');

  if (!isAuthenticated) {
    return <LoginForm />;
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Painel da Lu</h1>
        <nav className={styles.tabs} aria-label="Seções do painel">
          {TABS.map((tab) => (
            <Chip key={tab.id} selected={activeTab === tab.id} icon={tab.icon} onClick={() => setActiveTab(tab.id)}>
              {tab.label}
            </Chip>
          ))}
        </nav>
      </header>

      {activeTab === 'products' ? <ProductsPanel /> : <CampaignsPanel />}
    </div>
  );
}
