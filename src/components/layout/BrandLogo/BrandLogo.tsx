import { classNames } from '../../../utils/classNames';
import { BrandMark } from '../BrandMark/BrandMark';
import styles from './BrandLogo.module.css';

interface BrandLogoProps {
  size?: 'sm' | 'lg';
  tone?: 'dark' | 'light';
}

export function BrandLogo({ size = 'sm', tone = 'dark' }: BrandLogoProps) {
  return (
    <span className={classNames(styles.brand, styles[size], styles[tone])}>
      <BrandMark className={styles.mark} />
      <span className={styles.name}>
        Lu <em className={styles.highlight}>Cosméticos</em>
      </span>
    </span>
  );
}
