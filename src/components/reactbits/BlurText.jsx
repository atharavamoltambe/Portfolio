import { useEffect, useRef, useState } from "react";

/**
 * React Bits BlurText (JS + Tailwind).
 * Word-by-word entrance from subtle blur into focus; falls back cleanly for reduced motion.
 */
export default function BlurText({
  text = "",
  delay = 80,
  stepDuration = 0.4,
  blur = 6,
  direction = "bottom",
  threshold = 0.05,
  className = "",
  as: Tag = "p",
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

  const words = text.split(" ");
  const yStart = direction === "top" ? "-8px" : "8px";

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          aria-hidden="true"
          className="inline-block"
          style={{
            opacity: inView ? 1 : 0,
            filter: inView ? "blur(0px)" : `blur(${blur}px)`,
            transform: inView ? "translateY(0)" : `translateY(${yStart})`,
            transition: `opacity ${stepDuration}s ease ${idx * delay}ms, filter ${stepDuration}s ease ${idx * delay}ms, transform ${stepDuration}s ease ${idx * delay}ms`,
          }}
        >
          {word}
          {idx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </Tag>
  );
}
