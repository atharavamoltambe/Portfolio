import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

/**
 * React Bits ScrollReveal (JS + Tailwind + GSAP).
 * Reveals selected skill groups on scroll; respects reduced motion.
 */
export default function ScrollReveal({
  children,
  enableBlur = false,
  baseOpacity = 0,
  blurStrength = 4,
  translateY = 12,
  duration = 0.5,
  className = "",
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      gsap.set(el, { opacity: 1, y: 0, filter: "none" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {
          opacity: baseOpacity,
          y: translateY,
          filter: enableBlur ? `blur(${blurStrength}px)` : "none",
        },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration,
          ease: "power2.out",
          clearProps: "transform,filter",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [baseOpacity, blurStrength, duration, enableBlur, translateY]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
