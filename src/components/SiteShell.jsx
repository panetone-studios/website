import { useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router';
import { studio } from '../content.js';

const sections = [
  ['hex', 'Hex'],
  ['about', 'About'],
  ['contact', 'Contact'],
];

function SectionLinks() {
  return sections.map(([id, text]) => <Link key={id} to={`/#${id}`}>{text}</Link>);
}

export function SiteShell() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = pathname === '/design' ? `Design system | ${studio.name}` : studio.name;
    const id = hash.slice(1);
    if (id) {
      const target = document.getElementById(id);
      target?.scrollIntoView();
      target?.focus({ preventScroll: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header surface">
        <div className="container nav-row">
          <Link to="/" className="wordmark">{studio.name}</Link>
          <nav className="nav-links" aria-label="Primary"><SectionLinks /></nav>
        </div>
      </header>
      <Outlet />
      <footer className="site-footer surface surface-ink">
        <div className="container nav-row">
          <p className="wordmark">{studio.name}</p>
          <nav className="nav-links" aria-label="Sitemap">
            <Link to="/">Home</Link><SectionLinks /><Link to="/design">Design system</Link>
          </nav>
        </div>
      </footer>
    </>
  );
}
