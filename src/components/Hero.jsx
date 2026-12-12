export default function Hero() {
  return (
    <section className="hero-section site-container" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow__line" /> Developer portfolio · Philippines</p>
        <h1 id="hero-title">
          Joshua<span className="hero-title__dot">.</span><br />
          <span className="hero-title__accent">Laravel developer</span>
        </h1>
        <p className="hero-intro">
          Self-taught Laravel/PHP developer building practical web applications with clear, role-aware workflows.
        </p>
        <div className="hero-actions">
          <a className="button button--primary" href="#projects">View projects <span aria-hidden="true">↘</span></a>
          <a className="text-link" href="#contact">Contact <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <aside className="hero-aside" aria-label="Focus areas">
        <div className="hero-aside__topline"><span>FOCUS</span><span>01 / 03</span></div>
        <div className="focus-row"><span className="focus-row__index">01</span><span>Laravel</span></div>
        <div className="focus-row"><span className="focus-row__index">02</span><span>PHP</span></div>
        <div className="focus-row"><span className="focus-row__index">03</span><span>Web applications</span></div>
        <p className="hero-aside__note">Built around real workflows, not just screens.</p>
      </aside>

      <a className="hero-scroll" href="#about"><span>Scroll to explore</span><span aria-hidden="true">↓</span></a>
    </section>
  );
}
