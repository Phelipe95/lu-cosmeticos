import { Heart } from 'lucide-react';
import { useId } from 'react';
import { classNames } from '../../../utils/classNames';
import styles from './RotatingSeal.module.css';

interface RotatingSealProps {
  text: string;
  className?: string;
}

/** Decorative round seal with text running around a circle. */
export function RotatingSeal({ text, className }: RotatingSealProps) {
  const pathId = useId();

  return (
    <div className={classNames(styles.seal, className)}>
      <svg viewBox="0 0 100 100" className={styles.ring}>
        <defs>
          <path id={pathId} d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" />
        </defs>
        <text className={styles.text}>
          <textPath href={`#${pathId}`} textLength="236">
            {text}
          </textPath>
        </text>
      </svg>
      <Heart className={styles.icon} size={22} fill="currentColor" />
    </div>
  );
}
