// src/pages/Projects.jsx: "/projects"  grid of ProjectCards
// Tab, search text and tag filter live in the URL (useSearchParams), e.g.
// #/projects?tab=attended&tag=CTF, so a filtered view can be shared and
// the Back button returns to the same filters.

function ProjectCard({ item }) {
  return (
    <Link className="item" to={`/projects/${item.id}`}>
      <div className="thumb-wrap">
        <SafeImage className="thumb" src={item.thumb} alt="" />
        <div className="overlay">{item.title}</div>
      </div>
      <div className="body">
        <h6>{item.title}</h6>
        <div className="tags">{item.tags.map((tag) => <span key={tag}>./{tag}</span>)}</div>
      </div>
    </Link>
  );
}

function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get('tab') || 'project';
  const tag = searchParams.get('tag') || '';
  const [query, setQuery] = useState(searchParams.get('q') || '');

  // Update one URL parameter and keep the others
  function setParam(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value); else next.delete(key);
    setSearchParams(next, { replace: true });
  }

  const inTab = items.filter((item) => item.type === tab);
  const allTags = [...new Set(inTab.flatMap((item) => item.tags))].sort();
  const q = query.trim().toLowerCase();
  const shown = inTab
    .filter((item) => !tag || item.tags.includes(tag))
    .filter((item) => !q || item.title.toLowerCase().includes(q) || item.tags.some((t) => t.toLowerCase().includes(q)));

  return (
    <section id="projects">
      <div className="wrap">
        <div className="prompt">root@charmine : ~#</div>
        <h1 className="sec">./Events &amp;&amp; ./Projects</h1>

        <div className="tabs" role="tablist" aria-label="Projects and events">
          {itemTypes.map((type) => (
            <button key={type.key} type="button" role="tab" aria-selected={tab === type.key}
              className={tab === type.key ? 'tab active' : 'tab'}
              onClick={() => setSearchParams({ tab: type.key }, { replace: true })}>
              {type.label}
            </button>
          ))}
        </div>

        <div className="project-explorer">
          <label className="filter-search" htmlFor="projectSearch">search projects and events</label>
          <div className="filter-row">
            <input id="projectSearch" type="search" placeholder="try: Python, cloud, or CTF" autoComplete="off"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setParam('q', e.target.value.trim()); }} />
            <button className="filter-reset" type="button" onClick={() => { setQuery(''); setSearchParams({ tab }, { replace: true }); }}>Clear filters</button>
          </div>
          <div className="tag-filters" role="group" aria-label="Filter by skill">
            {allTags.map((t) => (
              <button key={t} type="button" className={t === tag ? 'tag-filter selected' : 'tag-filter'} aria-pressed={t === tag}
                onClick={() => setParam('tag', t === tag ? '' : t)}>./{t}</button>
            ))}
          </div>
          <p className="filter-status" role="status">Showing {shown.length} of {inTab.length}{tag ? ` · tag: ${tag}` : ''}{q ? ` · search: "${query.trim()}"` : ''}</p>
        </div>

        {shown.length > 0
          ? <div className="grid">{shown.map((item) => <ProjectCard key={item.id} item={item} />)}</div>
          : <p className="empty-state">No matches. Try another word or press <strong>Clear filters</strong>.</p>}
      </div>
    </section>
  );
}
