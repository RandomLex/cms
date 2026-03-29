import { useRef, useState, useEffect } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-markup';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-json';

function formatDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function readingTime(wordCount) {
  const mins = Math.max(1, Math.ceil(wordCount / 200));
  return `~${mins} min read`;
}

export default function Content({ page, loading, openCount }) {
  const scrollRef = useRef(null);
  const [progress, setProgress] = useState(0);

  // Scroll progress
  useEffect(() => {
    setProgress(0);
    const el = scrollRef.current;
    if (!el) return;
    function onScroll() {
      const { scrollTop, scrollHeight, clientHeight } = el;
      const max = scrollHeight - clientHeight;
      setProgress(max > 0 ? Math.round((scrollTop / max) * 100) : 100);
    }
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [page]);

  // Syntax highlighting + copy buttons
  useEffect(() => {
    if (!page) return;
    Prism.highlightAll();

    const pres = document.querySelectorAll('.prose pre');
    pres.forEach(pre => {
      if (pre.querySelector('.copy-btn')) return;
      const btn = document.createElement('button');
      btn.className = 'copy-btn';
      btn.textContent = 'Copy';
      btn.addEventListener('click', () => {
        const code = pre.querySelector('code');
        navigator.clipboard.writeText(code?.textContent || '').then(() => {
          btn.textContent = 'Copied!';
          btn.classList.add('copy-btn--done');
          setTimeout(() => {
            btn.textContent = 'Copy';
            btn.classList.remove('copy-btn--done');
          }, 2000);
        });
      });
      pre.appendChild(btn);
    });
  }, [page]);

  if (loading) {
    return <main className="content" ref={scrollRef}><p className="loading">Loading...</p></main>;
  }
  if (!page) {
    return <main className="content" ref={scrollRef}><p className="loading">Select a page from the sidebar.</p></main>;
  }

  return (
    <main className="content" ref={scrollRef}>
      <div className="content-sticky">
        <nav className="breadcrumb">
          <span className="breadcrumb-home">Knowledge Portal</span>
          <span className="breadcrumb-sep">/</span>
          <span className="breadcrumb-current">{page.title}</span>
        </nav>
        <div className="meta-bar">
          <span className="meta-item">📅 {formatDate(page.createdAt)}</span>
          <span className="meta-sep">·</span>
          <span className="meta-item">{page.wordCount?.toLocaleString()} words</span>
          <span className="meta-sep">·</span>
          <span className="meta-item">{readingTime(page.wordCount)}</span>
          <span className="meta-sep">·</span>
          <span className="meta-item">Opened {openCount} {openCount === 1 ? 'time' : 'times'}</span>
          <span className="meta-progress-label">{progress}%</span>
          <div className="meta-progress-track">
            <div className="meta-progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      <article
        className="prose"
        dangerouslySetInnerHTML={{ __html: page.html }}
      />
    </main>
  );
}
