import { Gift, Heart } from 'lucide-react';
import { KIT_TYPE, type Product } from '../../../models/product';
import { buildProductOrderMessage, buildWhatsAppLink } from '../../../utils/whatsapp';
import { WhatsAppIcon } from '../../icons/WhatsAppIcon';
import { Badge } from '../../ui/Badge/Badge';
import { LinkButton } from '../../ui/Button/Button';
import { PriceTag } from '../PriceTag/PriceTag';
import { ProductImage } from '../ProductImage/ProductImage';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const isKit = product.type.value === KIT_TYPE;
  const campaignNames = product.campaigns.map((campaign) => campaign.name).join(' · ');

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <ProductImage imageUrl={product.imageUrl} alt={product.name} dimmed={!product.available} />
        <div className={styles.badges}>
          {product.onSale && <Badge variant="sale">-{product.discountPercentage}%</Badge>}
          {isKit && (
            <Badge>
              <Gift size={12} /> Kit
            </Badge>
          )}
        </div>
        {!product.available && <span className={styles.soldOut}>Esgotado</span>}
      </div>

      <div className={styles.body}>
        <span className={styles.brand}>{product.brand.label}</span>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.description} title={product.description}>
          {product.description}
        </p>

        {campaignNames && (
          <p className={styles.campaigns}>
            <Heart size={12} fill="currentColor" aria-hidden="true" />
            {campaignNames}
          </p>
        )}

        <div className={styles.footer}>
          <PriceTag price={product.price} currentPrice={product.currentPrice} onSale={product.onSale} />
          <LinkButton
            href={buildWhatsAppLink(buildProductOrderMessage(product))}
            variant={product.available ? 'primary' : 'secondary'}
            size="sm"
            className={styles.orderButton}
            icon={<WhatsAppIcon width={15} height={15} />}
            aria-label={`${product.available ? 'Pedir' : 'Avise-me'}: ${product.name}`}
          >
            {product.available ? 'Pedir' : 'Avise-me'}
          </LinkButton>
        </div>
      </div>
    </article>
  );
}
