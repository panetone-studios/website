import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { studio } from "../../content.js";
import { renderCopy } from "./helpers/renderCopy.js";
import { renderSplitWords } from "./helpers/renderSplitWords.js";
import { splitBrandMarkup } from "./helpers/splitBrandMarkup.js";
import { useAboutPanelFitsBelowHeader } from "./useAboutPanelFitsBelowHeader.js";
import { useAboutSplitText } from "./useAboutSplitText.js";

export function AboutSection() {
  const { t } = useTranslation("editorial");
  const titleParts = splitBrandMarkup(
    t("studio.aboutTitle", { studio: studio.name }),
  );
  const title = titleParts.before + titleParts.brand + titleParts.after;

  const paragraphParts = splitBrandMarkup(
    t("studio.about", { studio: studio.name }),
  );
  const headingRef = useRef(null);
  const panelRef = useRef(null);
  const panelFits = useAboutPanelFitsBelowHeader(panelRef);
  useAboutSplitText(headingRef);

  return (
    <section
      id="about"
      tabIndex={-1}
      className="surface surface-yellow section-band split-hold"
      aria-labelledby="about-title"
      data-panel-fits={panelFits}
    >
      <div className="about-panel container split section-space" ref={panelRef}>
        <h2
          id="about-title"
          className="about-title display"
          aria-label={title}
          ref={headingRef}
        >
          <span aria-hidden="true" key={title}>
            {renderCopy(titleParts, renderSplitWords)}
          </span>
        </h2>
        <p className="lead split-lead about-copy">
          {renderCopy(paragraphParts)}
        </p>
      </div>
    </section>
  );
}
