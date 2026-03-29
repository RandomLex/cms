import SearchBar from './SearchBar';

export default function Sidebar({ pages, activeSlug, onSelect, search, onSearch }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-search">
        <SearchBar value={search} onChange={onSearch} />
      </div>
      <nav className="sidebar-nav">
        <p className="sidebar-section-label">Pages</p>
        {pages.length === 0 && <p className="no-results">No pages found.</p>}
        {pages.map(page => (
          <button
            key={page.slug}
            className={`nav-item ${page.slug === activeSlug ? 'active' : ''}`}
            onClick={() => onSelect(page.slug)}
          >
            {page.title}
          </button>
        ))}
      </nav>
    </aside>
  );
}
