import { useEffect, useRef, useState } from "react";
import { Sparkle } from "lucide-react";

const burstDuration = 5000;
const starCount = 3;

function createStar() {
  return {
    "--star-x": `${Math.random() * 100}%`,
    "--star-y": `${Math.random() * 120 - 20}%`,
    "--star-scale": 0.65 + Math.random() * 0.35,
  };
}

export function ContactSparkles({ active }) {
  const ref = useRef(null);
  const deadline = useRef(null);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [expired, setExpired] = useState(false);
  const [stars, setStars] = useState(() => Array.from({ length: starCount }, createStar));

  useEffect(() => {
    if (typeof IntersectionObserver !== 'function') {
      return;
    }

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry?.isIntersecting ?? false);
    });

    observer.observe(ref.current);
    preference.addEventListener("change", updatePreference);

    return () => {
      observer.disconnect();
      preference.removeEventListener("change", updatePreference);
    };
  }, []);

  useEffect(() => {
    deadline.current = null;
    setExpired(false);
  }, [active]);

  useEffect(() => {
    if (!active || !visible || reducedMotion) {
      return;
    }

    const now = Date.now();
    deadline.current ??= now + burstDuration;
    const remaining = deadline.current - now;

    if (remaining <= 0) {
      setExpired(true);
      return;
    }

    const timeout = window.setTimeout(() => setExpired(true), remaining);

    return () => window.clearTimeout(timeout);
  }, [active, visible, reducedMotion]);

  function repositionStar(index, event) {
    if (event.target !== event.currentTarget) {
      return;
    }

    setStars((current) => current.map((star, starIndex) => starIndex === index ? createStar() : star));
  }

  const running = active && visible && !reducedMotion && !expired;

  return (
    <span ref={ref} className="contact-sparkles" aria-hidden="true" data-active={active} data-running={running}>
      {stars.map((style, index) => (
        <span className="contact-star" key={index} style={style} onAnimationIteration={(event) => repositionStar(index, event)}>
          <Sparkle aria-hidden="true" />
        </span>
      ))}
    </span>
  );
}
