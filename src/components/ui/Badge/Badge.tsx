import type { ReactNode } from 'react';
import { classNames } from '../../../utils/classNames';
import styles from './Badge.module.css';

type BadgeVariant = 'primary' | 'sale' | 'soft' | 'muted';

interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
}

export function Badge({ variant = 'primary', children }: BadgeProps) {
  return <span className={classNames(styles.badge, styles[variant])}>{children}</span>;
}
