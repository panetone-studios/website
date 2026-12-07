import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { studio } from "../../content.js";
import { LanguageSelector } from "../LanguageSelector/index.js";
import { Logo } from "../Logo/index.js";
import { SectionLinks } from "../SectionLinks/index.js";

export function Header() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const copyTimer = useRef(null);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 0);
  const [copyResult, setCopyResult] = useState(null);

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
      window.clearTimeout(copyTimer.current);
      root.style.removeProperty("--header-height");
    };
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(studio.email);
      setCopyResult('copied');
    } catch {
      setCopyResult('copyFailed');
    }
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopyResult(null), 3000);
  }

  return (
    <header ref={ref} className="site-header" data-scrolled={scrolled}>
      <div className="container header-layout">
        <Link to="/" className="header-panel header-home surface surface-cyan" aria-label={t('navigation.studioHome', { studio: studio.name })}>
          <Logo />
        </Link>
        <nav className="header-panel header-nav nav-links surface surface-cyan" aria-label={t('navigation.primary')}>
          <SectionLinks />
        </nav>
        <div className="header-panel header-actions surface surface-cyan">
          <button type="button" className="header-contact" onClick={copyEmail} aria-label={t('navigation.copyEmail', { email: studio.email })}>
            {studio.email}
          </button>
          <LanguageSelector />
          <span className="header-copy-status" role="status">
            {copyResult && t(`navigation.${copyResult}`)}
          </span>
        </div>
      </div>
    </header>
  );
}
