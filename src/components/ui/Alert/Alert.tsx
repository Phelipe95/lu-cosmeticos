import { CircleAlert, CircleCheck } from 'lucide-react';
import type { ReactNode } from 'react';
import { classNames } from '../../../utils/classNames';
import styles from './Alert.module.css';

interface AlertProps {
  variant?: 'error' | 'success';
  children: ReactNode;
}

export function Alert({ variant = 'error', children }: AlertProps) {
  const Icon = variant === 'error' ? CircleAlert : CircleCheck;
  return (
    <div className={classNames(styles.alert, styles[variant])} role={variant === 'error' ? 'alert' : 'status'}>
      <Icon size={18} className={styles.icon} />
      <span>{children}</span>
    </div>
  );
}
