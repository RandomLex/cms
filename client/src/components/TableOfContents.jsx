import { useEffect, useRef } from 'react';

export default function TableOfContents({ headings, activeId }) {
  const activeRef = useRef(null);

  // Keep active item scrolled into view within the ToC panel
  useEffect(() => {
    if (activeRef.current) {
      activeRef.current.scrollIntoView({ block: 'nearest' });
    }
  }, [activeId]);

  if (!headings || headings.length === 0) return null;

  function handleClick(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <aside className="toc-wrapper">
      <p className="toc-title">On this page</p>
      <nav className="toc-nav">
        {headings.map(h => (
          <button
            key={h.id}
            ref={h.id === activeId ? activeRef : null}
            className={`toc-item toc-item--h${h.level} ${h.id === activeId ? 'active' : ''}`}
            onClick={() => handleClick(h.id)}
          >
            {h.text}
          </button>
        ))}
      </nav>
    </aside>
  );
}
