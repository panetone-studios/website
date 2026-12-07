import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { studio } from '../../content.js';
import { LanguageSelector } from '../LanguageSelector/index.js';
import { Logo } from '../Logo/index.js';
import { SectionLinks } from '../SectionLinks/index.js';

export function Header() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 0);

  useLayoutEffect(() => {
    const header = ref.current;
    const root = document.documentElement;
    const measure = () => root.style.setProperty('--header-height', `${header.getBoundingClientRect().height}px`);
    const onScroll = () => setScrolled(window.scrollY > 0);
    const observer = new ResizeObserver(measure);

    measure();
    observer.observe(header, { box: 'border-box' });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      root.style.removeProperty('--header-height');
    };
  }, []);

  return (
    <header ref={ref} className="site-header surface surface-cyan" data-scrolled={scrolled}>
      <div className="container nav-row">
        <Link to="/" className="header-home" aria-label={t('navigation.studioHome', { studio: studio.name })}><Logo /></Link>
        <nav className="nav-links" aria-label={t('navigation.primary')}>
          <SectionLinks />
          <div className="header-actions">
            <Link className="button header-contact" to="#contact">
              {t('navigation.contact')}
            </Link>
            <LanguageSelector />
          </div>
        </nav>
      </div>
    </header>
  );
}
