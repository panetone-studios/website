import { useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";

export function MobileMenu({ children, navigationKey }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const trigger = useRef(null);

  useEffect(() => {
    setOpen(false);
  }, [navigationKey]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 75rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) {
        setOpen(false);
      }
    };

    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function dismissWithEscape(event) {
    if (open && event.key === "Escape" && !event.defaultPrevented) {
      setOpen(false);
      trigger.current?.focus();
    }
  }

  function closeAfterNavigation(event) {
    if (event.target.closest("a")) {
      setOpen(false);
    }
  }

  return (
    <div className="mobile-menu" onKeyDown={dismissWithEscape}>
      <button
        ref={trigger}
        className="mobile-menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={t(open ? "navigation.closeMenu" : "navigation.openMenu")}
        onClick={() => setOpen(!open)}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <nav
        id={panelId}
        className="nav-links header-navigation mobile-menu-panel"
        data-open={open}
        aria-label={t("navigation.primary")}
        onClick={closeAfterNavigation}
      >
        {children}
      </nav>
    </div>
  );
}
