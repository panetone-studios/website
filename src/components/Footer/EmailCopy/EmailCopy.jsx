import { useEffect, useRef, useState } from "react";
import { Copy } from "lucide-react";
import { useTranslation } from "react-i18next";
import { directEmail } from "../../../email.js";

export function EmailCopy({ email }) {
  const request = useRef(0);
  const { t } = useTranslation();
  const [status, setStatus] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    return () => {
      request.current += 1;
    };
  }, [email]);

  async function copyEmail() {
    const currentRequest = ++request.current;
    setBusy(true);
    setStatus(null);

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard writing is unavailable");
      }

      await navigator.clipboard.writeText(email);

      if (request.current === currentRequest) {
        setStatus("footer.copied");
      }
    } catch {
      if (request.current === currentRequest) {
        setStatus("footer.copyFailed");
      }
    } finally {
      if (request.current === currentRequest) {
        setBusy(false);
      }
    }
  }

  return (
    <div className="footer-email">
      <div className="footer-email-row">
        <a className="email-address" href={directEmail(email)}>{email}</a>
        <button
          className="footer-copy-button"
          type="button"
          aria-label={t("footer.copyEmail")}
          aria-busy={busy}
          onClick={copyEmail}
        >
          <Copy aria-hidden="true" focusable="false" />
        </button>
      </div>
      <p className="footer-copy-status small-text" role="status">{status && t(status)}</p>
    </div>
  );
}
