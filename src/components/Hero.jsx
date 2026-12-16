import ResumeLink from './ResumeLink';

export default function Hero() {
  return (
    <section className="hero-section site-container" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-sequence hero-sequence--0"><span className="eyebrow__line" /> Developer portfolio · Philippines</p>
        <h1 id="hero-title">
          <span className="hero-name hero-sequence hero-sequence--1">Joshua<span className="hero-title__dot">.</span></span><br />
          <span className="hero-title__accent hero-sequence hero-sequence--2">Backend developer</span>
        </h1>
        <p className="hero-intro hero-sequence hero-sequence--3">
         Entry-Level Backend  Developer with hands-on experience building secure, multi-tenant web applications and implementing modern CI/CD workflows. Proficient in PHP, Laravel, MySQL, and developer. Skilled in gathering client requirements, writing maintainable code, and collaborating in team environments. Seeking to contribute clean architecture practices and problem-solving skills to a junior software development role.
        </p>
        <div className="hero-actions hero-sequence hero-sequence--4">
          <a className="button button--primary" href="#projects">View projects <span aria-hidden="true">↘</span></a>
          <ResumeLink className="button button--secondary" />
          <a className="text-link" href="#contact">Contact <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <aside className="hero-aside" aria-label="Focus areas">
        <div className="hero-aside__topline hero-sequence hero-sequence--2"><span>FOCUS</span><span>01 / 03</span></div>
        <div className="focus-row hero-sequence hero-sequence--5"><span className="focus-row__index">01</span><span>Laravel</span></div>
        <div className="focus-row hero-sequence hero-sequence--6"><span className="focus-row__index">02</span><span>PHP</span></div>
        <div className="focus-row hero-sequence hero-sequence--7"><span className="focus-row__index">03</span><span>Web applications</span></div>
       <div className="focus-row hero-sequence hero-sequence--8"><span className="focus-row__index">04</span><span>Backend</span></div>
        <p className="hero-aside__note hero-sequence hero-sequence--9">Built around real workflows, not just screens.</p>
      </aside>

      <a className="hero-scroll" href="#about"><span>Scroll to explore</span><span className="hero-scroll__arrow" aria-hidden="true">↓</span></a>
    </section>
  );
}
