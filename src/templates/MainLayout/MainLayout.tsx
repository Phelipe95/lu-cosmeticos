import { Outlet } from 'react-router-dom';
import { FloatingWhatsAppButton } from '../../components/layout/FloatingWhatsAppButton/FloatingWhatsAppButton';
import { Footer } from '../../components/layout/Footer/Footer';
import { Header } from '../../components/layout/Header/Header';
import styles from './MainLayout.module.css';

export function MainLayout() {
  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main}>
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
