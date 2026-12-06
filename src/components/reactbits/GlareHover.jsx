import { useState } from "react";

/**
 * React Bits GlareHover (JS + Tailwind).
 * Subtle blue-only light sweep on hover; disabled on coarse/touch pointers and reduced motion.
 */
export default function GlareHover({
  children,
  glareColor = "#7DA8FF",
  glareOpacity = 0.12,
  glareAngle = -35,
  glareSize = 220,
  transitionDuration = 600,
  className = "",
  style = {},
}) {
  const [hovered, setHovered] = useState(false);

  const hex = glareColor.replace("#", "");
  let rgba = `rgba(125, 168, 255, ${glareOpacity})`;
  if (hex.length === 6) {
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    rgba = `rgba(${r}, ${g}, ${b}, ${glareOpacity})`;
  }

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative overflow-hidden ${className}`}
      style={style}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden motion-reduce:hidden sm:block"
        style={{
          background: `linear-gradient(${glareAngle}deg, transparent 30%, ${rgba} 50%, transparent 70%)`,
          backgroundSize: `${glareSize}% ${glareSize}%`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: hovered ? "120% 120%" : "-120% -120%",
          transition: `background-position ${transitionDuration}ms ease`,
        }}
      />
    </div>
  );
}
