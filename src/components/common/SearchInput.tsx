interface SearchInputProps {
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}

function SearchInput({
  value,
  placeholder = "Search...",
  onChange,
}: SearchInputProps) {
  return (
    <input
      type="text"
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export default SearchInput;