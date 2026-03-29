export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-wrapper">
      <input
        type="text"
        className="search-input"
        placeholder="Search pages..."
        value={value}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  );
}
