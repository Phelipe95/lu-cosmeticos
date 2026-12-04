import type { Product } from '../../../models/product';
import { classNames } from '../../../utils/classNames';
import { formatCurrency } from '../../../utils/formatCurrency';
import styles from './PriceTag.module.css';

type PriceTagProps = Pick<Product, 'price' | 'currentPrice' | 'onSale'>;

export function PriceTag({ price, currentPrice, onSale }: PriceTagProps) {
  return (
    <div className={styles.priceTag}>
      {onSale && (
        <span className={styles.originalPrice}>
          <span className="visually-hidden">De </span>
          {formatCurrency(price)}
        </span>
      )}
      <span className={classNames(styles.currentPrice, onSale && styles.sale)}>
        {onSale && <span className="visually-hidden">Por </span>}
        {formatCurrency(currentPrice)}
      </span>
    </div>
  );
}
