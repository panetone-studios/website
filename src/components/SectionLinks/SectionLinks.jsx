import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { ProjectsMenu } from "../ProjectsMenu/index.js";

export function SectionLinks() {
  const { t } = useTranslation();

  return (
    <>
      <ProjectsMenu />
      {[['about', '/#about'], ['manifesto', '/#manifesto']].map(([key, href]) => (
        <Link className="nav-link" key={key} to={href}>
          <span>{t(`navigation.${key}`)}</span>
        </Link>
      ))}
    </>
  );
}
