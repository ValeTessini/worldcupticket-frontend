import type { ReactNode } from 'react';

type DropdownProps = {
  children: ReactNode;
};

function Dropdown({ children }: DropdownProps) {
  return (
    <div className="absolute right-0 mt-2 w-56 bg-popover text-popover-foreground border border-border rounded-lg p-2 z-50 flex flex-col gap-2.5">
      {children}
    </div>
  );
}

export default Dropdown;
