import { useEffect, useId, useRef, useState } from "react";

/**
 * React Bits CurvedLoop (JS + Tailwind).
 * Restrained SVG textPath marquee in navy/blue-gray; pauses on reduced motion.
 */
export default function CurvedLoop({
  marqueeText = "ENGINEERING · MUSIC · CURIOSITY · ",
  speed = 0.6,
  curveAmount = 110,
  direction = "left",
  interactive = false,
  className = "",
}) {
  const pathId = useId();
  const [offset, setOffset] = useState(0);
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);

  const normalized = marqueeText.endsWith(" ") ? marqueeText : `${marqueeText} `;
  const repeated = Array(6).fill(normalized).join("");

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId;
    const step = () => {
      if (!draggingRef.current) {
        setOffset((prev) => {
          const delta = direction === "right" ? speed : -speed;
          const next = prev + delta;
          if (next <= -400) return next + 400;
          if (next >= 0) return next - 400;
          return next;
        });
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [speed, direction]);

  const handlePointerDown = (e) => {
    if (!interactive) return;
    draggingRef.current = true;
    lastXRef.current = e.clientX;
  };

  const handlePointerMove = (e) => {
    if (!interactive || !draggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    setOffset((prev) => prev + dx * 0.6);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const pathD = `M-120,60 Q720,${60 + curveAmount} 1560,60`;

  return (
    <div
      className={`w-full overflow-hidden select-none ${
        interactive ? "cursor-grab active:cursor-grabbing" : ""
      } ${className}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 160"
        className="h-20 w-full overflow-visible sm:h-24"
        fill="none"
      >
        <defs>
          <path id={pathId} d={pathD} />
        </defs>
        <text
          fill="#9BAEC9"
          fillOpacity="0.6"
          className="font-mono text-[13px] tracking-[0.28em] uppercase"
        >
          <textPath href={`#${pathId}`} startOffset={`${offset}px`}>
            {repeated}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
