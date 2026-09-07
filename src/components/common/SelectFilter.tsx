interface SelectOption {
  label: string;
  value: string;
}

interface SelectFilterProps {
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
}

function SelectFilter({
  value,
  options,
  onChange,
}: SelectFilterProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {options.map((option) => (
        <option
          key={option.value}
          value={option.value}
        >
          {option.label}
        </option>
      ))}
    </select>
  );
}

export default SelectFilter;