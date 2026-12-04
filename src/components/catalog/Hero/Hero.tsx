import { ArrowRight, Gift, MessageCircleHeart, Tag } from 'lucide-react';
import { STORE_INFO } from '../../../config/storeInfo';
import { BrandMark } from '../../layout/BrandMark/BrandMark';
import { Button } from '../../ui/Button/Button';
import { RotatingSeal } from '../RotatingSeal/RotatingSeal';
import styles from './Hero.module.css';

const HIGHLIGHTS = [
  { icon: <Gift size={18} />, label: 'Kits montados com carinho' },
  { icon: <Tag size={18} />, label: 'Promoções especiais' },
  { icon: <MessageCircleHeart size={18} />, label: 'Pedido fácil pelo WhatsApp' },
];

interface HeroProps {
  onExploreCatalog: () => void;
  onExploreKits: () => void;
}

export function Hero({ onExploreCatalog, onExploreKits }: HeroProps) {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.content}`}>
        <div className={styles.text}>
          <span className="eyebrow">Perfumaria · Maquiagem · Presentes</span>
          <h1 className={styles.title}>
            Nosso presente, <em className={styles.highlight}>sua escolha.</em>
          </h1>
          <p className={styles.description}>
            A combinação perfeita entre as marcas que você ama e kits pensados para presentear quem é especial,
            inclusive você.
          </p>

          <div className={styles.actions}>
            <Button icon={<ArrowRight size={18} />} onClick={onExploreCatalog}>
              Ver catálogo
            </Button>
            <Button variant="secondary" icon={<Gift size={18} />} onClick={onExploreKits}>
              Ver kits
            </Button>
          </div>

          <ul className={styles.highlights}>
            {HIGHLIGHTS.map((highlight) => (
              <li key={highlight.label} className={styles.highlightItem}>
                <span className={styles.highlightIcon}>{highlight.icon}</span>
                {highlight.label}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.visual} aria-hidden="true">
          <div className={styles.arch}>
            <BrandMark className={styles.mark} />
            <span className={styles.archCaption}>{STORE_INFO.name}</span>
          </div>
          <RotatingSeal className={styles.seal} text="Kits · Presentes · Promoções · " />
        </div>
      </div>
    </section>
  );
}
