import { CircleAlert, LoaderCircle, SearchX } from 'lucide-react';
import type { ReactNode } from 'react';
import styles from './StatusMessage.module.css';

type StatusVariant = 'loading' | 'empty' | 'error';

interface StatusMessageProps {
  variant: StatusVariant;
  title: string;
  description?: string;
  action?: ReactNode;
}

const ICONS: Record<StatusVariant, ReactNode> = {
  loading: <LoaderCircle className={styles.spinning} size={36} />,
  empty: <SearchX size={36} />,
  error: <CircleAlert size={36} />,
};

export function StatusMessage({ variant, title, description, action }: StatusMessageProps) {
  return (
    <div className={styles.status} role={variant === 'error' ? 'alert' : 'status'}>
      <span className={styles.icon}>{ICONS[variant]}</span>
      <p className={styles.title}>{title}</p>
      {description && <p className={styles.description}>{description}</p>}
      {action}
    </div>
  );
}
