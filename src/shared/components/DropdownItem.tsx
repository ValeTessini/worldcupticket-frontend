import type { ReactNode } from 'react';
import { Link } from 'react-router';

import type { LucideIcon } from 'lucide-react';

type DropdownItemProps = {
  to?: string;
  icon: LucideIcon;
  children: ReactNode;
  onClick?: () => void;
};

const styles =
  'flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm font-medium hover:bg-secondary cursor-pointer transition-transform duration-200 hover:scale-105';

export default function DropdownItem({ to, icon: Icon, children, onClick }: DropdownItemProps) {
  const content = (
    <>
      <Icon size={18} />
      {children}
    </>
  );

  return to ? (
    <Link to={to} onClick={onClick} className={styles}>
      {content}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={styles}>
      {content}
    </button>
  );
}
