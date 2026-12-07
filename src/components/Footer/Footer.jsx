import { Link } from 'react-router';
import { studio } from '../../content.js';
import { directEmail } from '../../email.js';
import { FooterLogoGame } from '../FooterLogoGame/index.js';
import { SectionLinks } from '../SectionLinks/index.js';

export function Footer() {
  return (
    <footer className="site-footer surface surface-yellow">
      <div className="container footer-row">
        <div className="footer-details" data-footer-protected>
          <div className="footer-column">
            <h2 className="label" id="sitemap-label">Sitemap</h2>
            <nav className="nav-links footer-links" aria-labelledby="sitemap-label">
              <Link to="/">Home</Link><SectionLinks /><Link to="/design">Design system</Link>
            </nav>
          </div>
          <section className="footer-column" id="contact" tabIndex={-1} aria-labelledby="contact-title">
            <h2 className="label" id="contact-title">Contact</h2>
            <div className="footer-links">
              <a className="email-address" href={directEmail(studio.email)}>{studio.email}</a>
              {studio.instagram && <a href={studio.instagram}>Instagram</a>}
            </div>
          </section>
        </div>
        <div className="footer-logo"><FooterLogoGame /></div>
      </div>
    </footer>
  );
}
