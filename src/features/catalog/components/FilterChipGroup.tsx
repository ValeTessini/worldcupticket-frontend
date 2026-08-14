import FilterChip from './FilterChip';

type FilterChipGroupProps = {
  options: string[];
  value: string;
  onChange: (value: string) => void;
  variant?: 'primary' | 'accent';
};

export default function FilterChipGroup({ options, value, onChange, variant = 'primary',}: FilterChipGroupProps) {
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
