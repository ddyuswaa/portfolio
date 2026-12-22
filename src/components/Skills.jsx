const groups = [
  {
    label: 'Backend',
    items: ['PHP', 'Livewire', 'Volt', 'Python'],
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
    label: 'AI tools I use',
    wide: true,
    items: [
      'Stitch', 'Claude', 'Claude Duet', 'Gemini', 'Codex', 'Grok', 'OpenAI Chat', 'Antigravity',
      'Qwen', 'Freebuff', 'Genora AI', 'Copilot', 'GitHub Copilot', 'Copilot CLI', 'OpenClaw', 'Cursor',
    ],
  },
  {
    label: 'Notes',
    items: ['Notion', 'ClickUp'],
  },
  {
    label: 'Study',
    items: ['Coddytech', 'Roadmap.sh', 'FreeCodeCamp', 'Codecademy', 'MDN Web Docs', 'GeeksforGeeks', 'W3Schools'],
  },
  {
    label: 'Design templates',
    items: ['Getdesign.ai'],
  },
  {
    label: 'Projects I have',
    items: ['AI chatbot (Gemini API integration)', 'Portfolio', 'Image upload management system'],
  },
];

export default function Skills() {
  return (
    <section className="section-block section-block--panel" id="skills" aria-labelledby="skills-title">
      <div className="site-container">
        <div className="section-heading">
          <p className="section-index">02 / SKILLS</p>
          <h2 id="skills-title">Tools I work <span>with.</span></h2>
          <p className="section-summary">Technologies, AI tools, study platforms, and projects in my workflow.</p>
        </div>
        <div className="skills-grid">
          {groups.map((group) => (
            <div
              className={`skill-group${group.wide ? ' skill-group--wide' : ''}`}
              key={group.label}
            >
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
