// src/Layout.jsx: shared by every page. NavLink adds the "active" class
// to the link of the current page; <Outlet /> is where the page renders.
function Layout() {
  const { pathname } = useLocation();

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

      <footer>&lt;/&gt; with ❤️ by {profile.name} © 2026</footer>
    </>
  );
}
