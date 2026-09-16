import FilterChip from './FilterChip';

type FilterChipGroupProps<T extends string> = {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  variant?: 'primary' | 'accent';
};

export default function FilterChipGroup<T extends string>({
  options,
  value,
  onChange,
  variant = 'primary',
}: FilterChipGroupProps<T>) {
  return (
    <div className="flex flex-wrap flex-row gap-2">
      {options.map((option) => (
        <FilterChip
          key={option}
          active={option === value}
          onClick={() => onChange(option)}
          variant={variant}
        >
          {option}
        </FilterChip>
      ))}
    </div>
  );
}
