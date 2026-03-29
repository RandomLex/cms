export default function Content({ page, loading }) {
  if (loading) {
    return (
      <main className="content">
        <p className="loading">Loading...</p>
      </main>
    );
  }
  if (!page) {
    return (
      <main className="content">
        <p className="loading">Select a page from the sidebar.</p>
      </main>
    );
  }
  return (
    <main className="content">
      <nav className="breadcrumb">
        <span className="breadcrumb-home">Knowledge Portal</span>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-current">{page.title}</span>
      </nav>
      <article
        className="prose"
        dangerouslySetInnerHTML={{ __html: page.html }}
      />
    </main>
  );
}
