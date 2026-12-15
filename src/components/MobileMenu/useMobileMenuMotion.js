import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { animate } from "motion/mini";

const desktopQuery = "(min-width: 75rem)";
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const raised = "translateY(calc(-1 * var(--space-half)))";
const resting = "translateY(0px)";

function clearPanelAnimation(panel, animation) {
  animation.current?.cancel();
  animation.current = null;
  panel.style.removeProperty("opacity");
  panel.style.removeProperty("transform");
}

export function useMobileMenuMotion(panelRef) {
  const [phase, setPhase] = useState("closed");
  const animation = useRef(null);

  useEffect(() => {
    const panel = panelRef.current;
    const desktop = window.matchMedia(desktopQuery);
    const reducedMotion = window.matchMedia(reducedMotionQuery);

    function updateMotion() {
      if (desktop.matches) {
        clearPanelAnimation(panel, animation);
        setPhase("closed");
      } else if (reducedMotion.matches) {
        if (panel.inert) {
          setPhase("closed");
        } else {
          clearPanelAnimation(panel, animation);
        }
      }
    }

    updateMotion();
    desktop.addEventListener("change", updateMotion);
    reducedMotion.addEventListener("change", updateMotion);

    return () => {
      clearPanelAnimation(panel, animation);
      desktop.removeEventListener("change", updateMotion);
      reducedMotion.removeEventListener("change", updateMotion);
    };
  }, [panelRef]);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    const canAnimateSafely = typeof panel.animate === "function" && "inert" in panel;
    const skipAnimation = !canAnimateSafely || window.matchMedia(desktopQuery).matches
      || window.matchMedia(reducedMotionQuery).matches;

    if (phase === "closing" && skipAnimation) {
      setPhase("closed");
      return;
    }

    if (phase === "closed" || skipAnimation) {
      clearPanelAnimation(panel, animation);
      return;
    }

    const opening = phase === "open";
    const freshEntrance = opening && !animation.current;
    const keyframes = freshEntrance
      ? { opacity: [0.8, 1], transform: [raised, resting] }
      : { opacity: opening ? 1 : 0, transform: opening ? resting : raised };
    const run = animate(panel, keyframes, {
      duration: opening ? 0.18 : 0.14,
      ease: opening ? "easeOut" : "easeIn",
    });
    animation.current = run;

    run.then(() => {
      if (animation.current !== run) {
        return;
      }

      if (opening) {
        clearPanelAnimation(panel, animation);
      } else {
        // Keep the final frame until the closed render hides the panel.
        setPhase("closed");
      }
    });
  }, [panelRef, phase]);

  return [phase, setPhase];
}
