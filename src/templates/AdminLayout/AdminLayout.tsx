import { ArrowLeft, LogOut } from 'lucide-react';
import { Link, Outlet } from 'react-router-dom';
import { BrandLogo } from '../../components/layout/BrandLogo/BrandLogo';
import { Button } from '../../components/ui/Button/Button';
import { useAuth } from '../../hooks/useAuth';
import styles from './AdminLayout.module.css';

export function AdminLayout() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={`container ${styles.content}`}>
          <BrandLogo />
          <div className={styles.actions}>
            <Link to="/" className={styles.siteLink}>
              <ArrowLeft size={16} /> Ver site
            </Link>
            {isAuthenticated && (
              <Button variant="secondary" size="sm" icon={<LogOut size={16} />} onClick={logout}>
                Sair
              </Button>
            )}
          </div>
        </div>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </div>
  );
}
