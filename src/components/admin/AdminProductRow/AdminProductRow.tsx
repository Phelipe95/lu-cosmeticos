import { Pencil, Trash2 } from 'lucide-react';
import type { Product } from '../../../models/product';
import { Badge } from '../../ui/Badge/Badge';
import { Button } from '../../ui/Button/Button';
import { Switch } from '../../ui/Switch/Switch';
import { PriceTag } from '../../catalog/PriceTag/PriceTag';
import { ProductImage } from '../../catalog/ProductImage/ProductImage';
import styles from './AdminProductRow.module.css';

interface AdminProductRowProps {
  product: Product;
  disabled: boolean;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
  onToggleAvailability: (product: Product) => void;
}

export function AdminProductRow({ product, disabled, onEdit, onDelete, onToggleAvailability }: AdminProductRowProps) {
  return (
    <article className={styles.row}>
      <div className={styles.thumbnail}>
        <ProductImage imageUrl={product.imageUrl} alt={product.name} dimmed={!product.available} />
      </div>

      <div className={styles.info}>
        <h3 className={styles.name}>{product.name}</h3>
        <div className={styles.tags}>
          <Badge variant="soft">{product.brand.label}</Badge>
          <Badge variant="soft">{product.type.label}</Badge>
          {product.onSale && <Badge variant="sale">-{product.discountPercentage}%</Badge>}
          {product.campaigns.map((campaign) => (
            <Badge key={campaign.id} variant="muted">
              {campaign.name}
            </Badge>
          ))}
        </div>
      </div>

      <PriceTag price={product.price} currentPrice={product.currentPrice} onSale={product.onSale} />

      <div className={styles.actions}>
        <Switch
          id={`available-${product.id}`}
          label={product.available ? 'Disponível' : 'Esgotado'}
          checked={product.available}
          disabled={disabled}
          onChange={() => onToggleAvailability(product)}
        />
        <Button variant="secondary" size="sm" icon={<Pencil size={15} />} disabled={disabled} onClick={() => onEdit(product)}>
          Editar
        </Button>
        <Button
          variant="danger"
          size="sm"
          icon={<Trash2 size={15} />}
          disabled={disabled}
          aria-label={`Excluir ${product.name}`}
          onClick={() => onDelete(product)}
        />
      </div>
    </article>
  );
}
