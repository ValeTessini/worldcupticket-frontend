import { useCallback, useRef, useState } from 'react';

import { ChevronDown } from 'lucide-react';
import { useClickOutside } from '@/shared/hooks/useClickOutside';

type ListboxProps = {
  /** Cada opción: `value` es lo que se elige, `label` lo que se muestra. */
  options: { value: string; label: string }[];
  /** El valor elegido, o '' para "ninguno" (muestra el placeholder). */
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
};

const base = 'w-full cursor-pointer rounded-md px-3 py-2 text-left text-sm transition-colors';

function optionStyles(isSelected: boolean) {
  return `${base} ${isSelected ? 'bg-primary/10 font-medium text-foreground' : 'hover:bg-secondary'}`;
}

export default function Listbox({ options, value, onChange, placeholder }: ListboxProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);

  useClickOutside(menuRef, close, open);

  const textColor = value === '' ? 'text-muted-foreground' : 'text-foreground';
  const selected = options.find((option) => option.value === value);

  function select(option: string) {
    onChange(option);
    setOpen(false);
  }

  return (
    <div className="relative w-full" ref={menuRef}>
      <button
        type="button"
        className={`flex w-full cursor-pointer items-center justify-between rounded-lg border border-input bg-background px-3 py-2.5 text-sm outline-none transition-colors hover:border-ring focus:border-ring ${textColor}`}
        onClick={() => setOpen(!open)}
      >
        {selected ? selected.label : placeholder}
        <ChevronDown className="size-4 text-muted-foreground" />
      </button>

      {open && (
        <div className="scrollbar-slim absolute left-0 right-0 z-50 mt-2 max-h-64 overflow-y-auto rounded-lg border border-border bg-popover p-1 text-popover-foreground">
          <button type="button" className={optionStyles(value === '')} onClick={() => select('')}>
            {placeholder}
          </button>

          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              className={optionStyles(option.value === value)}
              onClick={() => select(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
