import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { projects } from "../../content.js";

export function ProjectsMenu() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const id = useId();
  const trigger = useRef(null);
  const container = useRef(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const dismissOutside = (event) => {
      if (!container.current?.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", dismissOutside);
    return () => document.removeEventListener("pointerdown", dismissOutside);
  }, [open]);

  function close() {
    setOpen(false);
  }

  function handleKeyDown(event) {
    const links = [...container.current.querySelectorAll(".projects-options a")];
    const current = links.indexOf(document.activeElement);

    if (event.key === "Escape" && open) {
      event.preventDefault();
      event.stopPropagation();
      close();
      trigger.current?.focus();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (links.length === 0) {
        return;
      }

      event.preventDefault();
      setOpen(true);

      const lastIndex = links.length - 1;
      const previousIndex = current <= 0 ? lastIndex : current - 1;
      const nextIndex = (current + 1) % links.length;
      const next = event.key === "ArrowDown" ? nextIndex : previousIndex;

      requestAnimationFrame(() => links[next]?.focus());
    }
  }

  function closeOnFocusExit(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      close();
    }
  }

  return (
    <div ref={container} className="projects-menu" onKeyDown={handleKeyDown} onBlur={closeOnFocusExit}>
      <button
        ref={trigger}
        className="nav-link projects-trigger"
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        <span>{t("navigation.projects")}</span>
        <ChevronDown aria-hidden="true" />
      </button>
      <ul className="projects-options" id={id} hidden={!open}>
        {projects.map(({ name, href }) => (
          <li key={href}><Link to={href} onClick={close}>{name}</Link></li>
        ))}
      </ul>
    </div>
  );
}
