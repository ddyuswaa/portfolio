const projects = [
  { number: '01', title: 'Food POS', description: 'A Laravel web app with admin, cashier, and kitchen roles.', visual: 'pos', visualLabel: 'ADMIN · CASHIER · KITCHEN' },
  { number: '02', title: 'Warehouse Management System', description: 'A multi-tenant system built in Laravel.', visual: 'warehouse', visualLabel: 'MULTI-TENANT · LARAVEL' },
];

function ProjectVisual({ project }) {
  return (
    <div className={`project-visual project-visual--${project.visual}`} aria-hidden="true">
      <span className="project-visual__index">PROJECT / {project.number}</span>
      <div className="project-visual__mark">
        {project.visual === 'pos' ? (
          <div className="role-stack"><span>ADMIN</span><span>CASHIER</span><span>KITCHEN</span></div>
        ) : (
          <div className="warehouse-mark"><span className="warehouse-mark__bar" /><span className="warehouse-mark__bar" /><span className="warehouse-mark__bar" /><span className="warehouse-mark__bar" /></div>
        )}
      </div>
      <span className="project-visual__caption">{project.visualLabel}</span>
    </div>
  );
}

export default function Projects() {
  return (
    <section className="section-block site-container" id="projects" aria-labelledby="projects-title">
      <div className="section-heading section-heading--row">
        <div><p className="section-index">03 / PROJECTS</p><h2 id="projects-title">Selected <span>work.</span></h2></div>
        <p className="section-summary">Two Laravel applications shared by Joshua.</p>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <ProjectVisual project={project} />
            <div className="project-card__body">
              <p className="project-card__number">{project.number} / LARAVEL</p>
              <h3>{project.title}</h3>
              <p className="project-card__description">{project.description}</p>
              <ul className="project-tech" aria-label="Technologies"><li>Laravel</li><li>PHP</li></ul>
              <div className="repo-placeholder"><span>GitHub</span><span>[link]</span></div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

