import CTA from '../components/CTA';

const contactItems = [
  { label: 'Email', value: '[email]' },
  { label: 'GitHub', value: '[GitHub URL]' },
  { label: 'Other links', value: '[other links]' },
];

export default function Contact() {
  return (
    <section className="section-block section-block--contact" id="contact" aria-labelledby="contact-title">
      <div className="site-container contact-layout">
        <div>
          <p className="section-index">04 / CONTACT</p>
          <h2 id="contact-title">Let’s talk <span>Laravel.</span></h2>
          <p className="contact-intro">I’m looking for an opportunity to grow as a Laravel developer.</p>
          <CTA />
        </div>
        <dl className="contact-list">
          {contactItems.map((item) => (
            <div className="contact-list__item" key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
