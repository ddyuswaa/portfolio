import tetrisShot from '../assets/tetris.png'
import kabiseraShot from '../assets/kabisera.png';
import aiShot from '../assets/ai.png';

const projects = [
  {
    number: '01',
    category: 'WEB PROJECT',
    title: 'Kabisera',
    description: 'A website with a full-screen photo slideshow.',
    tech: ['React', 'Laravel', 'PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    image: kabiseraShot,
    github: 'https://slide.gt.tc/?i=1',
  },
  {
    number: '02',
    category: 'GAME',
    title: 'Tetris Game',
    image: tetrisShot,
    description: 'A playable Tetris game in the browser.',
    tech: ['HTML', 'CSS', 'JavaScript', 'React'],
    visual: 'game',
    visualLabel: 'PLAYABLE IN THE BROWSER',
    live: 'https://ddyuswaa.github.io/tetris-game/',
    github: '',
  },
  {
    number: '03',
    category: 'AI PROJECT',
    title: 'AI Chatbot',
    image: aiShot,
    description: 'Gemini API AI',
    tech: ['Gemini API', 'React', 'HTML', 'CSS', 'JavaScript'],
    status: '',
    visual: 'ai',
    visualLabel: 'GEMINI API',
    github: '',
  },
];

function ProjectVisual({ project }) {
  return (
    <div className={`project-visual project-visual--${project.visual}`} aria-hidden="true">
      <span className="project-visual__index">PROJECT / {project.number}</span>
      {project.image ? (
        <img className="project-visual__image" src={project.image} alt={`${project.title} screenshot`} />
      ) : (
        <div className="project-visual__mark">
          {project.visual === 'pos' ? (
            <div className="role-stack"><span>ADMIN</span><span>CASHIER</span><span>KITCHEN</span></div>
          ) : project.visual === 'warehouse' ? (
            <div className="warehouse-mark"><span className="warehouse-mark__bar" /><span className="warehouse-mark__bar" /><span className="warehouse-mark__bar" /><span className="warehouse-mark__bar" /></div>
          ) : (
            <div className="role-stack"><span>GEMINI API</span></div>
          )}
        </div>
      )}
      <span className="project-visual__caption">{project.visualLabel}</span>
    </div>
  );
}

export default function Projects() {
  const visibleProjects = projects.filter((project) => !project.hidden);

  return (
    <section className="section-block site-container" id="projects" aria-labelledby="projects-title">
      <div className="section-heading section-heading--row">
        <div><p className="section-index">03 / PROJECTS</p><h2 id="projects-title">Selected <span>work.</span></h2></div>
        <p className="section-summary">Backend applications and a browser game shared by Joshua.</p>
      </div>
      <div className="project-grid">
        {visibleProjects.map((project) => (
          <article className="project-card" key={project.number}>
            <ProjectVisual project={project} />
            <div className="project-card__body">
              <p className="project-card__number">
                {project.number} / {project.category}
                {project.status ? ` · ${project.status}` : ''}
              </p>
              <h3>{project.title}</h3>
              <p className="project-card__description">{project.description}</p>
              <ul className="project-tech" aria-label="Technologies">
                {project.tech.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div className="repo-placeholder">
                <span>{project.live ? 'Live project' : 'GitHub'}</span>
                {project.live ? (
                  <a className="contact-link" href={project.live} target="_blank" rel="noreferrer">Play game ↗</a>
                ) : project.github ? (
                  <a className="contact-link" href={project.github} target="_blank" rel="noreferrer">View slideshow ↗</a>
                ) : (
                  <span></span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
