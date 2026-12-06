import { useEffect, useRef, useState } from "react";

/**
 * React Bits FadeContent (JS + Tailwind).
 * Reveals wrapped content as it enters the viewport.
 */
export default function FadeContent({
  children,
  blur = false,
  duration = 550,
  easing = "cubic-bezier(0.22, 1, 0.36, 1)",
  delay = 0,
  threshold = 0.05,
  initialOpacity = 0,
  className = "",
}) {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : initialOpacity,
        transform: inView ? "translateY(0)" : "translateY(10px)",
        filter: blur ? (inView ? "blur(0px)" : "blur(6px)") : "none",
        transition: `opacity ${duration}ms ${easing} ${delay}ms, transform ${duration}ms ${easing} ${delay}ms, filter ${duration}ms ${easing} ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
