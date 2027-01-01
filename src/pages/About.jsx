import Timeline from '../components/Timeline';

export default function About() {
  return (
    <section className="section-block site-container" id="about" aria-labelledby="about-title">
      <div className="section-heading">
        <p className="section-index">01 / ABOUT</p>
        <h2 id="about-title">A little about <span>me.</span></h2>
      </div>
      <div className="about-layout">
        <p className="about-lead">Entry-level Laravel developer with hands-on experience building web applications. I work with PHP, Laravel, MySQL, and React,
          and I've used CI/CD workflows in my projects. During my OJT at the Municipality of Sta. Cruz, Laguna,
          I worked with staff to understand their needs and built a image uploading system. I'm looking for a junior developer
          role where I can write clean, maintainable code and keep learning with a team.</p>
        <Timeline />
      </div>
    </section>
  );
}
