const groups = [
  {
    label: 'Backend',
    items: ['PHP', 'Laravel', 'Livewire', 'Volt', 'Python', 'Laravel Octane'],
  },
  {
    label: 'Frontend',
    items: ['React', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Blade', 'Tailwind CSS', 'Vite'],
  },
  {
    label: 'Desktop utilities',
    items: ['Python (mainly Tkinter)'],
  },
  {
    label: 'Databases',
    items: ['SQLite', 'MySQL'],
  },
  {
    label: 'AI and design tools I use',
    items: ['Claude', 'Gemini', 'ChatGPT', 'Codex', 'Grok', 'Qwen', 'Antigravity', 'Stitch', 'Cursor'],
  },
  {
    label: 'Learning',
    items: ['Coddytech', 'FreeCodeCamp', 'Codecademy', 'MDN Web Docs', 'GeeksforGeeks', 'W3Schools'],
  },
];

export default function Skills() {
  return (
    <section className="section-block section-block--panel" id="skills" aria-labelledby="skills-title">
      <div className="site-container">
        <div className="section-heading">
          <p className="section-index">02 / SKILLS</p>
          <h2 id="skills-title">Tools I work <span>with.</span></h2>
          <p className="section-summary">Technologies, tools, and study platforms in my workflow.</p>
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
