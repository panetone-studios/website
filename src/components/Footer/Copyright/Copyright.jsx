import { useTranslation } from "react-i18next";
import { developer } from "../../../content.js";

export function Copyright() {
  const { t } = useTranslation();

  return (
    <div className="copyright">
      <div className="container copyright-row">
        <p>© 2026 Panetone Studios</p>
        <a href={developer.url}>
          {t("footer.developer", { name: developer.name })}
        </a>
      </div>
    </div>
  );
}
