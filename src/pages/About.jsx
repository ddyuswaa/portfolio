import Timeline from '../components/Timeline';

export default function About() {
  return (
    <section className="section-block site-container" id="about" aria-labelledby="about-title">
      <div className="section-heading">
        <p className="section-index">01 / ABOUT</p>
        <h2 id="about-title">A little about <span>me.</span></h2>
      </div>
      <div className="about-layout">
        <p className="about-lead">I’m Joshua, a self-taught Laravel/PHP developer based in the Philippines. I completed an internship at the Municipal of Sta. Cruz, Laguna.</p>
        <Timeline />
      </div>
    </section>
  );
}
