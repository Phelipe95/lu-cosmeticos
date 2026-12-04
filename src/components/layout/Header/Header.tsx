import { Link } from 'react-router-dom';
import { STORE_INFO } from '../../../config/storeInfo';
import { buildWhatsAppLink } from '../../../utils/whatsapp';
import { InstagramIcon } from '../../icons/InstagramIcon';
import { WhatsAppIcon } from '../../icons/WhatsAppIcon';
import { LinkButton } from '../../ui/Button/Button';
import { BrandLogo } from '../BrandLogo/BrandLogo';
import styles from './Header.module.css';

const NAV_LINKS = [
  { label: 'Catálogo', to: '/#catalogo' },
  { label: 'Kits', to: '/?type=KIT#catalogo' },
  { label: 'Promoções', to: '/?onSale=true#catalogo' },
];

export function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.content}`}>
        <Link to="/" className={styles.logo} aria-label={`${STORE_INFO.name} - página inicial`}>
          <BrandLogo />
        </Link>

        <nav className={styles.nav} aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <Link key={link.label} to={link.to} className={styles.navLink}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <a
            href={STORE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.iconLink}
            aria-label={`Instagram ${STORE_INFO.instagramHandle}`}
          >
            <InstagramIcon width={20} height={20} />
          </a>
          <LinkButton href={buildWhatsAppLink()} size="sm" icon={<WhatsAppIcon width={16} height={16} />}>
            <span className={styles.whatsappLabel}>Fale com a Lu</span>
          </LinkButton>
        </div>
      </div>
    </header>
  );
}
