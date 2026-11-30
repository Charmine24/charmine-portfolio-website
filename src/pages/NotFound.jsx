// src/pages/NotFound.jsx: path="*"  any unknown URL
function NotFound() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  return (
    <section className="not-found">
      <div className="wrap">
        <div className="prompt">root@charmine : ~# cd {pathname}</div>
        <h1 className="sec">404: No such file or directory</h1>
        <p className="center">The page <code>{pathname}</code> doesn't exist. Try one of these:</p>
        <ul className="nf-links">
          <li><Link to="/">cd ~</Link></li>
          <li><Link to="/about">./About</Link></li>
          <li><Link to="/projects">./Projects</Link></li>
          <li><Link to="/contact">./Contact</Link></li>
        </ul>
        <p className="center"><button type="button" className="btn nf-back" onClick={() => navigate(-1)}>◀ go back</button></p>
      </div>
    </section>
  );
}
