import { useState } from 'react';
import { Eye, EyeOff, type LucideIcon } from 'lucide-react';

type TextFieldProps = {
  label: string;
  icon: LucideIcon;
  name: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  required?: boolean;
  defaultValue?: string;
  disabled?: boolean;
};

export default function TextField({
  label,
  icon: Icon,
  name,
  type = 'text',
  placeholder,
  autoComplete,
  required,
  defaultValue,
  disabled = false,
}: TextFieldProps) {
  const [visible, setVisible] = useState(false);

  const isPassword = type === 'password';
  const inputType = isPassword && visible ? 'text' : type;

  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>

      <span className="relative block">
        <Icon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

        <input
          name={name}
          type={inputType}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          defaultValue={defaultValue}
          disabled={disabled}
          className={`w-full rounded-lg border border-input bg-background py-2.5 pl-10 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-ring disabled:cursor-not-allowed disabled:opacity-60 [&::-ms-reveal]:hidden ${
            isPassword ? 'pr-10' : 'pr-3'
          }`}
        />

        {isPassword && (
          <button
            type="button"
            disabled={disabled}
            onClick={() => setVisible(!visible)}
            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-60"
          >
            {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        )}
      </span>
    </label>
  );
}
