// src/pages/ProjectDetail.jsx: "/projects/:id"  full info for one project or event
function ProjectDetail() {
  const { id } = useParams();                 // e.g. "proj-threat-intel-visualisation"
  const navigate = useNavigate();
  const location = useLocation();
  const [zoomed, setZoomed] = useState(null); // image shown full size

  const item = items.find((entry) => entry.id === id);

  // Close the full-size image with Escape (listener cleaned up on change/unmount)
  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e) => { if (e.key === 'Escape') setZoomed(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomed]);

  useEffect(() => {
    document.title = item ? `${item.title} | Charmine Yang` : 'Not found | Charmine Yang';
    return () => { document.title = 'root@charmine:~ | Charmine Yang'; };
  }, [item]);

  // navigate(-1) goes back; if this page was opened directly, go to the list instead
  const goBack = () => (location.key === 'default' ? navigate(`/projects?tab=${item ? item.type : 'project'}`) : navigate(-1));

  if (!item) {
    return (
      <section className="detail">
        <div className="wrap">
          <div className="prompt">root@charmine : ~# cat ./projects/{id}</div>
          <h1 className="sec">cat: {id}: No such file</h1>
          <p className="center"><Link className="btn" to="/projects">cd ./projects</Link></p>
        </div>
      </section>
    );
  }

  const siblings = items.filter((entry) => entry.type === item.type);
  const index = siblings.indexOf(item);
  const prev = siblings[index - 1];
  const next = siblings[index + 1];
  const typeLabel = itemTypes.find((t) => t.key === item.type).label;

  return (
    <section className="detail">
      <div className="wrap">
        <button type="button" className="btn back-btn" onClick={goBack}>← cd ..</button>
        <div className="prompt left">root@charmine : ~# cat ./projects/{item.id}</div>
        <h1 className="detail-title">{item.title}</h1>
        <p className="detail-meta">
          <Link to={`/projects?tab=${item.type}`}>{typeLabel}</Link>
          <span className="tags">{item.tags.map((tag) => <Link key={tag} to={`/projects?tab=${item.type}&tag=${encodeURIComponent(tag)}`}><span>./{tag}</span></Link>)}</span>
        </p>

        {item.images.length > 0 && (
          <div className="modal-gallery">
            {item.images.map((src, i) => (
              <SafeImage key={src} className="gallery-img" src={src} alt={`${item.title}, photo ${i + 1}`} onClick={() => setZoomed(src)} />
            ))}
          </div>
        )}

        {item.text.length > 0 && <div className="detail-text">{item.text.map((p, i) => <p key={i}>{p}</p>)}</div>}

        <nav className="pager" aria-label={`More ${typeLabel.toLowerCase()}`}>
          {prev ? <Link to={`/projects/${prev.id}`}>← {prev.title}</Link> : <span></span>}
          {next ? <Link to={`/projects/${next.id}`}>{next.title} →</Link> : <span></span>}
        </nav>
      </div>

      {zoomed && (
        <div className="lightbox" role="dialog" aria-label="Full-size image" onClick={() => setZoomed(null)}>
          <button className="lightbox-close" type="button" aria-label="Close image">&times;</button>
          <img src={zoomed} alt="" />
        </div>
      )}
    </section>
  );
}
