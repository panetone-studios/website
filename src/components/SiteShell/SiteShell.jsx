import { useEffect } from "react";
import { Outlet, useLocation, useNavigationType } from "react-router";
import { useTranslation } from "react-i18next";
import { studio } from "../../content.js";
import { Header } from "../Header/index.js";
import { Footer } from "../Footer/index.js";

export function SiteShell() {
  const { t, i18n } = useTranslation();
  const locale = i18n.resolvedLanguage;
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    const design = pathname === "/design";
    document.documentElement.lang = locale;
    document.title = design ? t("metadata.designTitle", { studio: studio.name }) : studio.name;
    document.querySelector('meta[name="description"]')?.setAttribute(
      "content",
      t(design ? "metadata.designDescription" : "metadata.homeDescription"),
    );
  }, [locale, pathname, t]);

  useEffect(() => {
    const id = hash.slice(1);
    if (id) {
      const target = document.getElementById(id);
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const behavior =
        navigationType === "POP" || reduceMotion ? "instant" : "smooth";
      target?.focus({ preventScroll: true });
      if (navigationType === "POP") {
        // Earlier sections can change height when their sticky layouts initialize.
        const frame = window.requestAnimationFrame(() => target?.scrollIntoView({ behavior }));
        return () => window.cancelAnimationFrame(frame);
      }

      target?.scrollIntoView({ behavior });
      return;
    }

    window.scrollTo(0, 0);
  }, [pathname, hash, key, navigationType]);

  return (
    <>
      <a className="skip-link" href="#main">
        {t('navigation.skip')}
      </a>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}
