import { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Content from './components/Content';
import TableOfContents from './components/TableOfContents';

const OPENS_KEY = 'cms_open_counts';

function getOpenCounts() {
  try { return JSON.parse(localStorage.getItem(OPENS_KEY)) || {}; } catch { return {}; }
}

export default function App() {
  const [allPages, setAllPages] = useState([]);
  const [search, setSearch] = useState('');
  const [activeSlug, setActiveSlug] = useState(null);
  const [currentPage, setCurrentPage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [pageCache, setPageCache] = useState({});
  const [openCounts, setOpenCounts] = useState(getOpenCounts);
  const [activeHeadingId, setActiveHeadingId] = useState(null);

  useEffect(() => {
    fetch('/api/pages')
      .then(r => r.json())
      .then(pages => {
        setAllPages(pages);
        const first = pages.find(p => p.slug === 'about') || pages[0];
        if (first) loadPage(first.slug);
      });
  }, []);

  function loadPage(slug) {
    setActiveSlug(slug);
    setActiveHeadingId(null);

    const counts = getOpenCounts();
    counts[slug] = (counts[slug] || 0) + 1;
    localStorage.setItem(OPENS_KEY, JSON.stringify(counts));
    setOpenCounts({ ...counts });

    if (pageCache[slug]) {
      setCurrentPage(pageCache[slug]);
      return;
    }
    setLoading(true);
    fetch(`/api/pages/${slug}`)
      .then(r => r.json())
      .then(data => {
        setPageCache(prev => ({ ...prev, [slug]: data }));
        setCurrentPage(data);
        setLoading(false);
      });
  }

  const filteredPages = search.trim() === ''
    ? allPages
    : allPages.filter(p => {
        const q = search.toLowerCase();
        const titleMatch = p.title.toLowerCase().includes(q);
        const cached = pageCache[p.slug];
        const contentMatch = cached ? cached.plainText.toLowerCase().includes(q) : false;
        return titleMatch || contentMatch;
      });

  return (
    <div className="app">
      <Header />
      <div className="layout">
        <Sidebar
          pages={filteredPages}
          activeSlug={activeSlug}
          onSelect={loadPage}
          search={search}
          onSearch={setSearch}
        />
        <Content
          page={currentPage}
          loading={loading}
          openCount={activeSlug ? (openCounts[activeSlug] || 1) : 0}
          onActiveHeading={setActiveHeadingId}
        />
        <TableOfContents
          headings={currentPage?.headings}
          activeId={activeHeadingId}
        />
      </div>
    </div>
  );
}
