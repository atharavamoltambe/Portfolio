import gsap from "gsap";
import { useEffect, useRef } from "react";

/**
 * React Bits SplitText (JS + Tailwind + GSAP).
 * Splits text into words or characters for a restrained entrance animation.
 */
export default function SplitText({
  text = "",
  className = "",
  delay = 45,
  duration = 0.65,
  ease = "power3.out",
  splitType = "words",
  from = { opacity: 0, y: 18 },
  to = { opacity: 1, y: 0 },
  tag: Tag = "h1",
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = el.querySelectorAll("[data-split-unit]");

    if (prefersReduced || targets.length === 0) {
      gsap.set(targets, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { ...from },
        {
          ...to,
          duration,
          ease,
          stagger: delay / 1000,
          clearProps: "transform",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [text, delay, duration, ease, from, to]);

  const units =
    splitType === "chars" ? text.split("") : text.split(" ");

  return (
    <Tag ref={containerRef} className={className} aria-label={text}>
      {units.map((unit, idx) => (
        <span
          key={`${unit}-${idx}`}
          data-split-unit
          aria-hidden="true"
          className="inline-block will-change-transform"
        >
          {unit === " " ? "\u00A0" : unit}
          {splitType !== "chars" && idx < units.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </Tag>
  );
}
