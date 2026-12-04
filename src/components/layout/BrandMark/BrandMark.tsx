import type { SVGProps } from 'react';

type BrandMarkProps = SVGProps<SVGSVGElement> & {
  title?: string;
};

/**
 * Lu Cosméticos symbol: an arched mirror holding an "L" monogram and a sparkle.
 * Colors come from CSS custom properties so the mark adapts to light and dark backgrounds.
 */
export function BrandMark({ title, ...props }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 48"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      {title && <title>{title}</title>}
      <path d="M2 46V20a18 18 0 0 1 36 0v26Z" fill="var(--brand-mark-fill, var(--color-primary))" />
      <path
        d="M6 42.5V20.5a14 14 0 0 1 28 0v22"
        fill="none"
        stroke="var(--color-gold)"
        strokeWidth="0.9"
        opacity="0.7"
      />
      <path
        d="M15 15.5v19h11.5"
        fill="none"
        stroke="var(--brand-mark-letter, var(--color-text-inverse))"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27.5 11.5c.55 3 1.6 4.05 4.6 4.6-3 .55-4.05 1.6-4.6 4.6-.55-3-1.6-4.05-4.6-4.6 3-.55 4.05-1.6 4.6-4.6Z"
        fill="var(--color-gold)"
      />
    </svg>
  );
}
