const { useState, useEffect } = React;

function ProjectDetail() {
  const [project, setProject] = useState(null);

  useEffect(() => {
    // Get project ID from URL query param
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    if (id && window.PROJECTS) {
      const p = window.PROJECTS.find(proj => proj.id === id);
      setProject(p);
      if (p) document.title = `${p.title} — Martina Vasconez`;
    }
  }, []);

  if (!project) {
    return (
      <div style={{padding: '80px 40px', textAlign: 'center'}}>
        <p>Project not found.</p>
        <a href="work.html">← Back to work</a>
      </div>
    );
  }

  return (
    <>
      <Nav active="work" />
      
      {/* Hero Image Section */}
      <section style={{paddingTop: 80, paddingBottom: 0}}>
        <div className="container">
          <div style={{
              width: "100%",
              aspectRatio: "16 / 9",
              marginBottom: 80,
              borderRadius: 22,
              background: "var(--paper)",
              display: "block"
            }}></div>
        </div>
      </section>

      {/* Results Card */}
      <section style={{padding: '60px 0 0'}}>
        <div className="container" style={{maxWidth: 920}}>
          <div className="reveal" style={{
            background: 'var(--paper)',
            borderRadius: 20,
            padding: '36px 40px',
            marginBottom: 80,
            display: 'grid',
            gridTemplateColumns: '1fr 2fr',
            gap: 40,
            alignItems: 'start',
          }}>
            <div>
              <div style={{fontFamily: "JetBrains Mono", fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12}}>
                Company
              </div>
              <div style={{fontSize: 20, fontWeight: 700, marginBottom: 28}}>
                {project.client}
              </div>
              
              <div style={{fontFamily: "JetBrains Mono", fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12}}>
                Category
              </div>
              <div style={{fontSize: 20, fontWeight: 700}}>
                {project.cat}
              </div>
            </div>
            <div>
              <div style={{fontFamily: "JetBrains Mono", fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12}}>
                Results
              </div>
              <div style={{fontSize: 18, lineHeight: 1.65, fontWeight: 500}}>
                {project.metric}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section style={{paddingBottom: 120}}>
        <div className="container" style={{maxWidth: 760}}>
          <div className="reveal d1">
            <h2 style={{fontSize: 42, fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 24, lineHeight: 1.1}}>
              The challenge
            </h2>
            <p style={{fontSize: 18, lineHeight: 1.75, color: 'var(--muted)', marginBottom: 32}}>
              {project.blurb}
            </p>
          </div>

          {/* Quote/Insight Section */}
          <div className="reveal d2" style={{
            background: 'var(--black)',
            color: 'white',
            borderRadius: 18,
            padding: '48px 40px',
            margin: '60px 0',
            textAlign: 'center',
            borderLeft: '4px solid var(--lime)',
          }}>
            <blockquote style={{fontSize: 24, fontWeight: 600, lineHeight: 1.5, maxWidth: 600, margin: '0 auto'}}>
              "Strategy + execution. The work isn't done until it compounds."
            </blockquote>
          </div>

          <div className="reveal d3">
            <h2 style={{fontSize: 32, fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 24, marginTop: 60}}>
              What I built
            </h2>
            <p style={{fontSize: 18, lineHeight: 1.75, color: 'var(--muted)', marginBottom: 20}}>
              The detailed story of how this project came together. Every decision had context, and the results tell you which bets paid off.
            </p>
            <p style={{fontSize: 18, lineHeight: 1.75, color: 'var(--muted)'}}>
              <em>To hear the full breakdown and the metrics behind it, reach out. I love walking through the work and answering the hard questions.</em>
            </p>
          </div>

          <div className="reveal d4" style={{marginTop: 60, paddingTop: 40, borderTop: '1px solid var(--line)'}}>
            <a href="index.html#contact" className="btn btn-primary">
              Talk about this project
              <ArrowR />
            </a>
          </div>
        </div>
      </section>

      {/* Explore Other Works */}
      <section className="section" style={{background: 'var(--paper)', paddingTop: 80}}>
        <div className="container">
          <h2 style={{fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 48}}>
            Explore other <span className="gradient-text">work</span>
          </h2>
          <div className="work-grid reveal">
            {window.PROJECTS.filter(p => p.id !== project.id).slice(0, 3).map(p => <WorkCard key={p.id} p={p} />)}
          </div>
          <div style={{marginTop: 48, textAlign: 'center'}}>
            <a href="work.html" className="btn btn-secondary">
              See all projects
              <ArrowR />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

function App() {
  useReveal();
  useScrollWordReveal();
  return <ProjectDetail />;
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
