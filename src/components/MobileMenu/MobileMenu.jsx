import { useEffect, useId, useRef } from "react";
import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useMobileMenuMotion } from "./useMobileMenuMotion.js";

export function MobileMenu({ children, navigationKey }) {
  const { t } = useTranslation();
  const panelId = useId();
  const trigger = useRef(null);
  const panel = useRef(null);
  const [phase, setPhase] = useMobileMenuMotion(panel);
  const open = phase === "open";

  useEffect(() => {
    setPhase("closed");
  }, [navigationKey, setPhase]);

  function dismissWithEscape(event) {
    if (open && event.key === "Escape" && !event.defaultPrevented) {
      trigger.current?.focus();
      setPhase("closing");
    }
  }

  function closeAfterNavigation(event) {
    if (event.target.closest("a")) {
      setPhase("closed");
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
        onClick={() => setPhase(open ? "closing" : "open")}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <nav
        ref={panel}
        id={panelId}
        className="nav-links header-navigation mobile-menu-panel"
        data-phase={phase}
        inert={phase === "closing"}
        aria-hidden={phase === "closing" || undefined}
        aria-label={t("navigation.primary")}
        onClick={closeAfterNavigation}
      >
        {children}
      </nav>
    </div>
  );
}
