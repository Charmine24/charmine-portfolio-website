// src/Layout.jsx: shared by every page. NavLink adds the "active" class
// to the link of the current page; <Outlet /> is where the page renders.
function Layout() {
  const { pathname } = useLocation();
  const server = useServerStatus();

  // Start each new page at the top (like a normal page load)
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  const linkClass = ({ isActive }) => (isActive ? 'active' : undefined);

  return (
    <>
      <nav aria-label="Main">
        <ul>
          <li><NavLink to="/about" className={linkClass}>./About</NavLink></li>
          <li><NavLink to="/projects" className={linkClass}>./Projects</NavLink></li>
          <li><NavLink to="/" end className={({ isActive }) => (isActive ? 'brand active' : 'brand')}>root@charmine:~</NavLink></li>
          <li><NavLink to="/contact" className={linkClass}>./Contact</NavLink></li>
          <li><a href={profile.resume} target="_blank" rel="noopener">./Resume</a></li>
        </ul>
        <PathBar />
      </nav>

      <main className="page">
        <Outlet />
      </main>

      <footer>
        &lt;/&gt; with ❤️ by {profile.name} © 2026
        {server && (
          <span className="server-status" title="This page is being served by server.js">
            <span className="dot" aria-hidden="true"></span> served by Node.js {server.node} · up {formatUptime(server.uptimeSeconds)}
          </span>
        )}
      </footer>
    </>
  );
}

// Week 14: ask the Node.js server (server.js) for its status once.
// js/api.js decides where the server is: the same site when server.js serves
// it, or the hosted copy when the page is on GitHub Pages.
// If no server answers, this stays null and the footer looks as before.
function useServerStatus() {
  const [status, setStatus] = useState(null);
  useEffect(() => {
    let active = true;                        // ignore a late answer after unmount
    window.PortfolioApi.health().then((data) => { if (active && data) setStatus(data); });
    return () => { active = false; };
  }, []);
  return status;
}

const formatUptime = (seconds) => window.PortfolioApi.formatUptime(seconds);
