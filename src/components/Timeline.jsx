const experience = [
  {
    role: 'Product Listing Specialist',
    company: 'BPO Company, W Concept Account',
    period: '2026 – Present',
    points: [
      'Prepare product listings for W Concept, a Korean fashion and lifestyle e-commerce platform.',
      'Translate Korean product content into English.',
    ],
  },
  {
    role: 'Laravel Developer Intern (OJT)',
    company: 'Municipality of Sta. Cruz, Laguna',
    period: '2026',
    points: [
      'Developed and deployed a municipal document uploading system using Laravel and PHP.',
      'Worked with municipal staff to gather requirements, turn them into technical specifications, and deliver updates.',
      'Joined peer code reviews, fixed bugs, and improved system performance.',
      'Kept clear documentation and reported progress to non-technical stakeholders.',
    ],
  },
];

export default function Timeline() {
  return (
    <aside className="experience-note" aria-label="Experience">
      <div className="experience-note__label"><span className="status-dot" /> Experience</div>
      {experience.map((job) => (
        <article className="experience-entry" key={job.role}>
          <h3>{job.role}</h3>
          <p className="experience-entry__meta">{job.company} · {job.period}</p>
          <ul className="experience-entry__points">
            {job.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </article>
      ))}
      <article className="experience-entry">
        <h3>Bachelor of Science in Information Technology</h3>
        <p className="experience-entry__meta">PHINMA Union College of Laguna · 2020 – 2026</p>
      </article>
    </aside>
  );
}
