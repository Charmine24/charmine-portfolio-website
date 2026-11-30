// src/components/PathBar.jsx: a terminal-style address bar, like the
// ◀ ▶ bar in the Week 13 React Router demos.
//   ◀  = navigate(-1)   (browser Back)
//   ▶  = navigate(1)    (browser Forward)
//   type a path and press Enter = navigate(path); a bad path shows the 404 page
function PathBar() {
  const location = useLocation();
  const navigate = useNavigate();
  const navigationType = useNavigationType();   // 'PUSH' | 'REPLACE' | 'POP'

  const current = location.pathname + location.search;
  const [draft, setDraft] = useState(current);

  // React Router stores the position in the history stack in history.state.idx
  const index = (window.history.state && window.history.state.idx) || 0;
  const [furthest, setFurthest] = useState(index);

  // Keep the box in sync with the URL, and remember how far forward we can go
  useEffect(() => {
    setDraft(current);
    // A new page (PUSH) removes the "forward" entries; Back/Forward (POP) keeps them
    setFurthest((max) => (navigationType === 'PUSH' ? index : Math.max(max, index)));
  }, [location.key]);

  function go(e) {
    e.preventDefault();
    let path = draft.trim().replace(/^#/, '') || '/';
    if (!path.startsWith('/')) path = '/' + path;
    if (path !== current) navigate(path);
  }

  return (
    <form className="pathbar" onSubmit={go} aria-label="Address bar">
      <button type="button" className="pathbar-btn" onClick={() => navigate(-1)} disabled={index === 0} aria-label="Back">◀</button>
      <button type="button" className="pathbar-btn" onClick={() => navigate(1)} disabled={index >= furthest} aria-label="Forward">▶</button>
      <label className="pathbar-field">
        <span className="pathbar-prompt" aria-hidden="true">root@charmine:~$ cd</span>
        <span className="visually-hidden">Go to path</span>
        <input value={draft} onChange={(e) => setDraft(e.target.value)} spellCheck="false" autoComplete="off" />
      </label>
      <button type="submit" className="pathbar-btn pathbar-go" aria-label="Go">⏎</button>
    </form>
  );
}
