import { useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { useTranslation } from "react-i18next";
import { studio } from "../../content.js";
import { ContactSparkles } from "../ContactSparkles/index.js";
import { LanguageSelector } from "../LanguageSelector/index.js";
import { Logo } from "../Logo/index.js";
import { SectionLinks } from "../SectionLinks/index.js";
import { MobileMenu } from "../MobileMenu/index.js";

export function Header() {
  const { t } = useTranslation();
  const location = useLocation();
  const ref = useRef(null);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 0);

  useLayoutEffect(() => {
    const header = ref.current;
    const root = document.documentElement;
    const measure = () => {
      const rowHeight = header.querySelector(".nav-row").getBoundingClientRect().height;
      const rulesHeight = header.querySelector(".header-rules").getBoundingClientRect().height;

      root.style.setProperty("--header-height", `${rowHeight + rulesHeight}px`);
    };
    const onScroll = () => {
      const hasScrolled = window.scrollY > 0;

      setScrolled(hasScrolled);
    };

    measure();
    onScroll();

    const observer = new ResizeObserver(measure);
    observer.observe(header.querySelector(".nav-row"));
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      root.style.removeProperty("--header-height");
    };
  }, []);

  const navigation = (
    <>
      <SectionLinks />
      <div className="header-actions">
        <Link className="nav-link header-contact" to="#contact">
          <span className="header-contact-label">
            {t("navigation.contact")}
            <ContactSparkles active={!scrolled} />
          </span>
        </Link>
        <LanguageSelector />
      </div>
    </>
  );

  return (
    <header ref={ref} className="site-header" data-scrolled={scrolled}>
      <div className="header-surface">
        <div className="container nav-row">
          <Link to="/" className="header-home" aria-label={t("navigation.studioHome", { studio: studio.name })}>
            <Logo />
          </Link>
          <MobileMenu navigationKey={location.key}>{navigation}</MobileMenu>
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
