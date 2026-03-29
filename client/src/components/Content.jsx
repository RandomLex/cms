export default function Content({ page, loading }) {
  if (loading) {
    return <main className="content"><p className="loading">Loading...</p></main>;
  }
  if (!page) {
    return <main className="content"><p className="loading">Select a page from the sidebar.</p></main>;
  }
  return (
    <main className="content">
      <article
        className="prose"
        dangerouslySetInnerHTML={{ __html: page.html }}
      />
    </main>
  );
}
