export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-wrapper">
      <svg className="search-icon" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="9" cy="9" r="6" stroke="#999" strokeWidth="1.5"/>
        <path d="M13.5 13.5L17 17" stroke="#999" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
      <input
        type="text"
        className="search-input"
        placeholder="Search..."
        value={value}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  );
}
