import { useState } from 'react';
import { classNames } from '../../../utils/classNames';
import { resolveImageUrl } from '../../../utils/resolveImageUrl';
import { BrandMark } from '../../layout/BrandMark/BrandMark';
import styles from './ProductImage.module.css';

interface ProductImageProps {
  imageUrl: string | null;
  alt: string;
  dimmed?: boolean;
}

export function ProductImage({ imageUrl, alt, dimmed }: ProductImageProps) {
  const [hasError, setHasError] = useState(false);
  const source = resolveImageUrl(imageUrl);

  return (
    <div className={classNames(styles.frame, dimmed && styles.dimmed)}>
      {source && !hasError ? (
        <img src={source} alt={alt} className={styles.image} loading="lazy" onError={() => setHasError(true)} />
      ) : (
        <div className={styles.placeholder} role="img" aria-label={alt}>
          <BrandMark className={styles.placeholderMark} />
        </div>
      )}
    </div>
  );
}
