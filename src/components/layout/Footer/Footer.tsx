import { Link } from 'react-router-dom';
import { STORE_INFO } from '../../../config/storeInfo';
import { buildWhatsAppLink } from '../../../utils/whatsapp';
import { InstagramIcon } from '../../icons/InstagramIcon';
import { WhatsAppIcon } from '../../icons/WhatsAppIcon';
import { BrandLogo } from '../BrandLogo/BrandLogo';
import styles from './Footer.module.css';

const SHORTCUTS = [
  { label: 'Todos os produtos', to: '/#catalogo' },
  { label: 'Kits para presente', to: '/?type=KIT#catalogo' },
  { label: 'Em promoção', to: '/?onSale=true#catalogo' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.content}`}>
        <div className={styles.about}>
          <BrandLogo tone="light" size="lg" />
          <p className={styles.slogan}>{STORE_INFO.slogan}</p>
          <p className={styles.brands}>Revendedora {STORE_INFO.brands.join(' · ')}</p>
        </div>

        <nav className={styles.column} aria-label="Atalhos do catálogo">
          <h2 className={styles.heading}>Catálogo</h2>
          {SHORTCUTS.map((shortcut) => (
            <Link key={shortcut.label} to={shortcut.to} className={styles.link}>
              {shortcut.label}
            </Link>
          ))}
        </nav>

        <div className={styles.column}>
          <h2 className={styles.heading}>Fale com a Lu</h2>
          <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer" className={styles.link}>
            <WhatsAppIcon width={18} height={18} /> {STORE_INFO.whatsappDisplay}
          </a>
          <a href={STORE_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
            <InstagramIcon width={18} height={18} /> {STORE_INFO.instagramHandle}
          </a>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <span>
          © {currentYear} {STORE_INFO.name}
        </span>
        <Link to="/admin" className={styles.link}>
          Área da Lu
        </Link>
      </div>
    </footer>
  );
}
