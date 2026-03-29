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

export default function Content({ page, loading, openCount, onActiveHeading }) {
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

  // Track active heading: IntersectionObserver + bottom-of-page fallback
  useEffect(() => {
    if (!page || !onActiveHeading) return;
    const el = scrollRef.current;
    if (!el) return;

    const getHeadings = () => [...el.querySelectorAll('.prose h2, .prose h3')];

    // Bottom-of-page fallback: highlight the last heading visible on screen
    function onScroll() {
      const { scrollTop, scrollHeight, clientHeight } = el;
      const atBottom = scrollHeight - scrollTop - clientHeight < 50;
      if (!atBottom) return;

      const containerRect = el.getBoundingClientRect();
      const headings = getHeadings();
      let lastVisible = null;
      for (const h of headings) {
        const rect = h.getBoundingClientRect();
        if (rect.top >= containerRect.top && rect.top <= containerRect.bottom) {
          lastVisible = h;
        }
      }
      if (lastVisible) onActiveHeading(lastVisible.id);
    }

    // IntersectionObserver for normal scrolling
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.filter(e => e.isIntersecting);
        if (visible.length > 0) {
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          onActiveHeading(visible[0].target.id);
        }
      },
      { root: el, rootMargin: '-10% 0px -70% 0px', threshold: 0 }
    );

    getHeadings().forEach(h => observer.observe(h));
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener('scroll', onScroll);
    };
  }, [page, onActiveHeading]);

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
