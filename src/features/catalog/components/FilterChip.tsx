import type { ReactNode } from 'react';

type FilterChipProps = {
  children: ReactNode;
  onClick: () => void;
  active?: boolean; // default false
  variant?: 'primary' | 'accent'; // default 'primary'
};

export default function FilterChip({
  children,
  onClick,
  active = false,
  variant = 'primary',
}: FilterChipProps) {
  const activeStyles =
    variant === 'accent'
      ? 'border-accent bg-accent text-accent-foreground'
      : 'border-primary bg-primary text-primary-foreground';
  const inactiveStyles = 'border-border bg-background text-muted-foreground hover:text-foreground';
  const currentStyles = active ? activeStyles : inactiveStyles;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${currentStyles} px-3.5 py-1.5 rounded-full border text-sm font-medium cursor-pointer transition-colors`}
    >
      {children}
    </button>
  );
}
