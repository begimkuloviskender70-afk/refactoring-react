import "./SearchInput.css";

export default function SearchInput({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Поиск по имени..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="search-input"
    />
  );
}
