import { useEffect } from "react";
import { Outlet, useLocation, useNavigationType } from "react-router";
import { studio } from "../../content.js";
import { Header } from "../Header/index.js";
import { Footer } from "../Footer/index.js";
import { Copyright } from "../Copyright/index.js";

export function SiteShell() {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    document.title =
      pathname === "/design" ? `Design system | ${studio.name}` : studio.name;
    const id = hash.slice(1);
    if (id) {
      const target = document.getElementById(id);
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const behavior =
        navigationType === "POP" || reduceMotion ? "instant" : "smooth";
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ behavior });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, key, navigationType]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <Outlet />
      <Footer />
      <Copyright />
    </>
  );
}
