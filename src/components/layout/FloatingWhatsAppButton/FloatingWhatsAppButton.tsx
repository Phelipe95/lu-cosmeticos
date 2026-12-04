import { buildWhatsAppLink } from '../../../utils/whatsapp';
import { WhatsAppIcon } from '../../icons/WhatsAppIcon';
import styles from './FloatingWhatsAppButton.module.css';

export function FloatingWhatsAppButton() {
  return (
    <a
      href={buildWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.button}
      aria-label="Conversar no WhatsApp"
    >
      <WhatsAppIcon width={30} height={30} />
    </a>
  );
}
