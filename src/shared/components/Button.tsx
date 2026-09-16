import type { ReactNode } from 'react';

import { LoaderCircle, type LucideIcon } from 'lucide-react';

type ButtonProps = {
  children: ReactNode;
  icon?: LucideIcon;
  loading?: boolean;
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: () => void;
};

export default function Button({
  children,
  icon: Icon,
  loading,
  type = 'button',
  disabled,
  onClick,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {!loading && children}
      {loading ? (
        <LoaderCircle className="size-4 animate-spin" />
      ) : (
        Icon && <Icon className="size-4" />
      )}
    </button>
  );
}
