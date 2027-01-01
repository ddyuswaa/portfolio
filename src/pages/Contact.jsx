import CTA from '../components/CTA';
import SocialIcon from '../components/SocialLinks';
import { socialLinks } from '../data/socialLinks';

const contactItems = [
  {
    label: 'Email',
    value: 'Joshuaregalado245@gmail.com',
    href: 'mailto:Joshuaregalado245@gmail.com',
    ariaLabel: 'Email Joshua at Joshuaregalado245@gmail.com',
  },
  {
    label: 'GitHub',
    value: 'ddyuswaa (Joshuaaaa)',
    href: 'https://github.com/ddyuswaa',
    external: true,
    ariaLabel: 'Joshua on GitHub (opens in new tab)',
  },
  ...socialLinks.map((social) => ({
    label: social.label,
    value: social.handle,
    href: social.href,
    external: true,
    iconId: social.id,
    ariaLabel: social.ariaLabel,
  })),
];

export default function Contact() {
  return (
    <section className="section-block section-block--contact" id="contact" aria-labelledby="contact-title">
      <div className="site-container contact-layout">
        <div>
          <p className="section-index">05 / CONTACT</p>
          <h2 id="contact-title">Let’s talk <span>software development.</span></h2>
          <p className="contact-intro">I’m looking for an opportunity to grow as a software developer.</p>
          <CTA />
        </div>
        <dl className="contact-list">
          {contactItems.map((item) => (
            <div className="contact-list__item" key={item.label}>
              <dt>{item.label}</dt>
              <dd>
                <a
                  className={item.iconId ? 'contact-link contact-link--social' : 'contact-link'}
                  href={item.href}
                  aria-label={item.ariaLabel}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                >
                  {item.iconId && <SocialIcon id={item.iconId} size={15} />}
                  <span>{item.value}</span>
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
