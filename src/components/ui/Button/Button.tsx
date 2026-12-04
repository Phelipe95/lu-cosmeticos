import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { classNames } from '../../../utils/classNames';
import styles from './Button.module.css';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'whatsapp' | 'danger';
type ButtonSize = 'sm' | 'md';

interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  fullWidth?: boolean;
}

type ButtonProps = ButtonStyleProps & ButtonHTMLAttributes<HTMLButtonElement>;
type LinkButtonProps = ButtonStyleProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

function buildClassName({ variant = 'primary', size = 'md', fullWidth }: ButtonStyleProps, className?: string) {
  return classNames(styles.button, styles[variant], styles[size], fullWidth && styles.fullWidth, className);
}

export function Button({ variant, size, icon, fullWidth, className, children, type = 'button', ...props }: ButtonProps) {
  return (
    <button type={type} className={buildClassName({ variant, size, fullWidth }, className)} {...props}>
      {icon}
      {children}
    </button>
  );
}

export function LinkButton({ variant, size, icon, fullWidth, className, children, ...props }: LinkButtonProps) {
  const isExternal = props.href.startsWith('http');
  return (
    <a
      className={buildClassName({ variant, size, fullWidth }, className)}
      {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
      {...props}
    >
      {icon}
      {children}
    </a>
  );
}
