import { Link, useLocation } from "react-router";
import { useTranslation } from "react-i18next";
import { ArrowUpRight } from "lucide-react";
import { projects, studio } from "../../../content.js";
import { EmailCopy } from "../EmailCopy/index.js";

export function FooterContent() {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  return (
    <div className="container">
      <div className="footer-details">
        <div className="footer-column">
          <h2 className="footer-heading" id="sitemap-label">
            {t("footer.site")}
          </h2>
          <nav
            className="footer-links small-text"
            aria-labelledby="sitemap-label"
          >
            <Link to={pathname}>{t("footer.backToTop")}</Link>
            <Link to="/#about">{t("footer.about")}</Link>
            <Link to="/#manifesto">{t("footer.manifesto")}</Link>
            <Link to="/design">
              {t("footer.design")}
              <ArrowUpRight aria-hidden="true" focusable="false" />
            </Link>
          </nav>
        </div>
        <div className="footer-column">
          <h2 className="footer-heading" id="projects-label">
            {t("footer.projects")}
          </h2>
          <ul
            className="footer-links footer-projects small-text"
            aria-labelledby="projects-label"
          >
            {projects.map(({ name, href }) => (
              <li key={name}>
                {href ? <Link to={href}>{name}</Link> : <span>{name}</span>}
              </li>
            ))}
          </ul>
        </div>
        <section
          className="footer-column footer-contact"
          id="contact"
          tabIndex={-1}
          aria-label={t("navigation.contact")}
        >
          <div className="footer-links small-text">
            <EmailCopy email={studio.email} />
            <a className="footer-instagram" href={studio.instagram}>
              {t("footer.instagram", { handle: studio.instagramHandle })}
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
