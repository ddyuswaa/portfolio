const groups = [
  {
    label: 'From your brief',
    items: ['Laravel', 'PHP'],
  },
  {
    label: 'Present in this portfolio codebase',
    items: ['JavaScript', 'React', 'Vite', 'Tailwind CSS'],
  },
];

export default function Skills() {
  return (
    <section className="section-block section-block--panel" id="skills" aria-labelledby="skills-title">
      <div className="site-container">
        <div className="section-heading">
          <p className="section-index">02 / SKILLS</p>
          <h2 id="skills-title">Tools I work <span>with.</span></h2>
          <p className="section-summary">No proficiency ratings or extra technologies added without confirmation.</p>
        </div>
        <div className="skills-grid">
          {groups.map((group) => (
            <div className="skill-group" key={group.label}>
              <h3>{group.label}</h3>
              <ul className="skill-list">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
