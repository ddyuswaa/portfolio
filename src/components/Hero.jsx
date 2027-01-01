import ResumeLink from './ResumeLink';
import profilePhoto from '../assets/joshua-profile.jpg';

const techTags = ['PHP', 'MySQL', 'Laravel', 'Git'];

export default function Hero() {
  return (
    <section className="hero-section site-container" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="hero-badge hero-sequence hero-sequence--0">
          <span className="hero-badge__dot" aria-hidden="true" />
          Available for opportunities
        </p>
        <h1 id="hero-title">
          <span className="hero-name hero-sequence hero-sequence--1">
            Joshua Lanz A.<br />Regalado<span className="hero-title__dot" aria-hidden="true" />
          </span>
          <br />
          <span className="hero-title__accent hero-sequence hero-sequence--2">Software Developer</span>
        </h1>
        <p className="hero-intro hero-sequence hero-sequence--3">
          Entry-level Software Developer building secure, multi-tenant web applications and modern CI/CD workflows. Skilled in PHP, MySQL, and clean architecture, collaborating in team environments to deliver maintainable code and reliable solutions.
        </p>
        <div className="hero-actions hero-sequence hero-sequence--4">
          <a className="button button--primary" href="#projects">View projects <span aria-hidden="true">↘</span></a>
          <ResumeLink className="button button--secondary">Download CV</ResumeLink>
        </div>
        <ul className="hero-socials hero-sequence hero-sequence--5" aria-label="Social links">
          <li>
            <a href="https://github.com/ddyuswaa" target="_blank" rel="noopener noreferrer">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
              <span>GitHub</span>
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/joshua-regalado-5936bb366/" target="_blank" rel="noopener noreferrer">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              <span>LinkedIn</span>
            </a>
          </li>
          <li>
            <a href="mailto:Joshuaregalado245@gmail.com">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>Email</span>
            </a>
          </li>
        </ul>
      </div>

      <div className="hero-portrait hero-sequence hero-sequence--2">
        <div className="hero-portrait__frame">
          <img
            className="hero-portrait__photo"
            src={profilePhoto}
            alt="Joshua Lanz A. Regalado"
            width="1080"
            height="1080"
          />
          <div className="hero-portrait__footer">
            <span className="hero-portrait__code" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
                <line x1="14" y1="4" x2="10" y2="20" />
              </svg>
            </span>
            <ul className="hero-portrait__tags" aria-label="Main technologies">
              {techTags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          </div>
        </div>
      </div>

      <a className="hero-scroll" href="#about"><span>Scroll to explore</span><span className="hero-scroll__arrow" aria-hidden="true">↓</span></a>
    </section>
  );
}
