import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { studio } from "../../content.js";
import { locales } from "../../locales/preference.js";
import { LanguageSelector } from "../LanguageSelector/index.js";
import { Logo } from "../Logo/index.js";
import { SectionLinks } from "../SectionLinks/index.js";

export function Header() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 0);

  useLayoutEffect(() => {
    const header = ref.current;
    const root = document.documentElement;

    const measure = () =>
      root.style.setProperty(
        "--header-height",
        `${header.getBoundingClientRect().height}px`,
      );

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(header, { box: "border-box" });

    const onScroll = () => setScrolled(window.scrollY > 0);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      root.style.removeProperty("--header-height");
    };
  }, []);

  return (
    <header
      ref={ref}
      className="site-header"
      data-scrolled={scrolled}
    >
      <div className="header-surface surface surface-cyan">
        <div className="container nav-row">
          <Link to="/" className="header-home" aria-label={t('navigation.studioHome', { studio: studio.name })}>
            <Logo />
          </Link>
          <nav className="nav-links" aria-label={t('navigation.primary')}>
            <SectionLinks />
            <div className="header-actions">
              <Link className="nav-link header-contact" to="#contact">
                <span>{t('navigation.contact')}</span>
                {locales.map(({ id }) => (
                  <span className="nav-link-reserve" aria-hidden="true" key={id}>{t('navigation.contact', { lng: id })}</span>
                ))}
              </Link>
              <LanguageSelector />
            </div>
          </nav>
        </div>
      </div>
      <div className="header-rules" aria-hidden="true">
        <div className="header-rule surface surface-yellow" />
        <div className="header-rule surface surface-magenta" />
        <div className="header-rule surface surface-ink" />
      </div>
    </header>
  );
}
