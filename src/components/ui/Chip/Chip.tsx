import type { ReactNode } from 'react';
import { classNames } from '../../../utils/classNames';
import styles from './Chip.module.css';

interface ChipProps {
  selected: boolean;
  icon?: ReactNode;
  children: ReactNode;
  onClick: () => void;
}

export function Chip({ selected, icon, children, onClick }: ChipProps) {
  return (
    <button
      type="button"
      className={classNames(styles.chip, selected && styles.selected)}
      aria-pressed={selected}
      onClick={onClick}
    >
      {icon}
      {children}
    </button>
  );
}
