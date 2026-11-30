// src/pages/About.jsx: "/about"  education & experience timeline + awards
function About() {
  return (
    <>
      <section id="experience">
        <div className="wrap">
          <div className="prompt">root@charmine : ~#</div>
          <h1 className="sec">./Education &amp;&amp; ./Experience</h1>

          <div className="timeline">
            <div className="tl-track"></div>
            <div className="tl-fill" style={{ height: '100%' }}></div>

            {experience.map((job, index) => {
              const side = index % 2 === 0 ? 'l' : 'r';        // alternate sides like the original
              const card = (
                <div className="card">
                  <h3>{job.title}</h3>
                  <h4>{job.org}</h4>
                  <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
              );
              const node = <div className="tl-node"><SafeImage src={job.logo} alt={job.org} /></div>;
              const date = <div className="tl-date">{job.date}</div>;
              return (
                <div className={`tl-row ${side}`} key={job.title}>
                  {side === 'l' ? <>{card}{node}{date}</> : <>{date}{node}{card}</>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="awards">
        <div className="wrap">
          <div className="prompt">root@charmine : ~#</div>
          <h1 className="sec">ls Awards/ Certs/</h1>
          <div className="award-cols">
            {awards.map((group) => (
              <div className="award-box" key={group.heading}>
                <h5>{group.heading}:</h5>
                <ul>{group.items.map((award, i) => <li key={i}>{award}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
