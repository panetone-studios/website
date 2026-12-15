import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

const repeats = Array.from({ length: 20 }, (_, index) => index);

export function CurrentWork() {
  const { t } = useTranslation();
  const status = t('landing.status');
  const strip = useRef(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver !== 'function') {
      return;
    }

    const observerOptions = {
      rootMargin: "20px 0px 20px 0px",
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setEntered(true);
      observer.disconnect();
    }, observerOptions);

    observer.observe(strip.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={strip}
      className="current-work surface surface-ink label"
      data-entered={entered}
    >
      <p className="visually-hidden">{status}</p>
      <div className="ticker-track" aria-hidden="true">
        {repeats.map((index) => (
          <span key={index}>{status}</span>
        ))}
      </div>
    </div>
  );
}
