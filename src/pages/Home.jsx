// src/pages/Home.jsx: "/"  hero section + 3 stat callouts

// Typing effect: one effect with a timer, cleaned up on every change/unmount
function useTypedWords(words) {
  const [wordIndex, setWordIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex];
    let delay = deleting ? 45 : 90;
    if (!deleting && length === word.length) delay = 1400;      // pause on the full word
    const timer = setTimeout(() => {
      if (!deleting && length === word.length) setDeleting(true);
      else if (deleting && length === 0) { setDeleting(false); setWordIndex((i) => (i + 1) % words.length); }
      else setLength((n) => n + (deleting ? -1 : 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [words, wordIndex, length, deleting]);

  return words[wordIndex].slice(0, length);
}

function Home() {
  const typed = useTypedWords(profile.typedWords);
  const projectCount = items.filter((i) => i.type === 'project').length;
  const eventCount = items.length - projectCount;
  const awardCount = awards.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <section id="home">
      <div className="wrap">
        <div className="hero">
          <SafeImage className="profile" src={profile.photo} alt={profile.name} />
          <div>
            <h1>root@charmine :~# whoami</h1>
            <h2>Hi! I'm Charmine. I'm passionate about <br /><span className="typed">{typed}</span><span className="cursor">&nbsp;</span></h2>
            <p>{profile.intro}</p>
            <div className="hero-actions">
              <Link className="btn" to="/projects">cd ./projects</Link>
              <a className="btn" href={profile.resume} target="_blank" rel="noopener">My Resume</a>
            </div>
          </div>
        </div>

        <div className="stats" aria-label="At a glance">
          <Link className="stat" to="/projects?tab=project"><strong>{projectCount}</strong><span>projects</span></Link>
          <Link className="stat" to="/projects?tab=attended"><strong>{eventCount}</strong><span>events</span></Link>
          <Link className="stat" to="/about"><strong>{awardCount}</strong><span>awards &amp; certs</span></Link>
        </div>
      </div>
    </section>
  );
}
