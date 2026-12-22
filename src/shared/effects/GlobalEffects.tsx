import { useLocation } from "react-router-dom";
import useCollapse from "@/shared/hooks/useCollapse";
import RevealTextEffect from "@/shared/effects/RevealTextEffect";
import AboutSvgEffect from "@/shared/effects/AboutSvgEffect";
import ScrollMoveUpEffect from "@/shared/effects/ScrollMoveUpEffect";
import ScrollRotateMoveEffect from "@/shared/effects/ScrollRotateMoveEffect";
import FadeAnimEffect from "@/shared/effects/FadeAnimEffect";
import ScaleImageScrollEffect from "@/shared/effects/ScaleImageScrollEffect";
import AnimZoominEffect from "@/shared/effects/AnimZoominEffect";
import { usePrefersReducedMotion } from "@/shared/hooks/usePrefersReducedMotion";
import { useEffect, useState } from "react";

/**
 * Wait until the first paint is done and the browser is idle before starting the scroll effects.
 * They are all below the fold or decorative, so this keeps them off the critical path: the page
 * paints and becomes interactive first, then the effects attach (within ~1.2 s at the latest).
 */
function useAfterFirstPaint() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let idleId: number | undefined;
    let timeoutId: number | undefined;
    const rafId = requestAnimationFrame(() => {
      // Safari has no requestIdleCallback: fall back to a short timeout.
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(() => setReady(true), { timeout: 1200 });
      } else {
        timeoutId = setTimeout(() => setReady(true), 200) as unknown as number;
      }
    });
    return () => {
      cancelAnimationFrame(rafId);
      if (idleId !== undefined) window.cancelIdleCallback?.(idleId);
      if (timeoutId !== undefined) clearTimeout(timeoutId);
    };
  }, []);
  return ready;
}

/**
 * Scroll effects used by the site's pages, remounted on route change so the new page's DOM is
 * initialized (SPA navigation doesn't remount MainLayout, so they are keyed by pathname).
 */
export default function GlobalEffects() {
  const location = useLocation();
  const key = location.pathname;
  const ready = useAfterFirstPaint();

  // Collapsible blocks (data-bs-toggle): bind document-level handlers fresh on each route.
  useCollapse();

  // Reduced motion: drop movement that is only decoration (rotation, scale-on-scroll, move-up)
  // and let the remaining reveals finish at once, so text and images are simply there.
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    let cancelled = false;
    import("gsap").then(({ default: gsap }) => {
      if (!cancelled) gsap.globalTimeline.timeScale(reduced ? 1000 : 1);
    });
    return () => {
      cancelled = true;
    };
  }, [reduced]);

  if (!ready) return null;

  return (
    <>
      <RevealTextEffect key={`reveal-${key}`} />
      <AboutSvgEffect key={`about-svg-${key}`} />
      {!reduced && <ScrollMoveUpEffect key={`move-${key}`} />}
      {!reduced && <ScrollRotateMoveEffect key={`rotate-move-${key}`} />}
      <FadeAnimEffect key={`fade-${key}`} />
      {!reduced && <ScaleImageScrollEffect key={`scale-img-${key}`} />}
      <AnimZoominEffect key={`anim-zoomin-${key}`} />
    </>
  );
}
