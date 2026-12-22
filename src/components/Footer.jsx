import SocialIcon from './SocialLinks';
import { socialLinks } from '../data/socialLinks';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container site-footer__inner">
        <a className="site-brand site-brand--footer" href="#home" aria-label="Back to home">J<span>.</span></a>
        <p>Joshua · Laravel / PHP Developer · Philippines</p>
        <div className="site-footer__actions">
 
          <div className="footer-social" aria-label="Social links">
            {socialLinks.map((social) => (
              <a
                key={social.id}
                className="footer-social__link"
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.ariaLabel}
              >
                <SocialIcon id={social.id} size={16} />
              </a>
            ))}
          </div>
          <a className="back-to-top" href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
