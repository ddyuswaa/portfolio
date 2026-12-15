const projects = [
  {
    number: '01',
    category: 'LARAVEL',
    title: 'Food POS',
    description: 'A Laravel web app with admin, cashier, and kitchen roles.',
    tech: ['Laravel', 'PHP'],
    visual: 'pos',
    visualLabel: 'ADMIN · CASHIER · KITCHEN',
    github: '',
  },
  {
    number: '02',
    category: 'LARAVEL',
    title: 'Warehouse Management System',
    description: 'A multi-tenant system built in Laravel.',
    tech: ['Laravel', 'PHP'],
    visual: 'warehouse',
    visualLabel: 'MULTI-TENANT · LARAVEL',
    github: '',
  },
  {
    number: '03',
    category: 'AI PROJECT',
    title: '',
    description: '',
    tech: ['Gemini API'],
    status: '',
    visual: 'ai',
    visualLabel: 'GEMINI API',
    github: '',
    hidden: true,
  },
];

function ProjectVisual({ project }) {
  return (
    <div className={`project-visual project-visual--${project.visual}`} aria-hidden="true">
      <span className="project-visual__index">PROJECT / {project.number}</span>
      <div className="project-visual__mark">
        {project.visual === 'pos' ? (
          <div className="role-stack"><span>ADMIN</span><span>CASHIER</span><span>KITCHEN</span></div>
        ) : project.visual === 'warehouse' ? (
          <div className="warehouse-mark"><span className="warehouse-mark__bar" /><span className="warehouse-mark__bar" /><span className="warehouse-mark__bar" /><span className="warehouse-mark__bar" /></div>
        ) : (
          <div className="role-stack"><span>GEMINI API</span></div>
        )}
      </div>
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
        <p className="section-summary">Two Laravel applications shared by Joshua.</p>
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
                <span>GitHub</span>
                {project.github ? (
                  <a className="contact-link" href={project.github} target="_blank" rel="noreferrer">View repository ↗</a>
                ) : (
                  <span>[link]</span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
