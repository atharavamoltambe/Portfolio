import { useEffect, useRef, useState } from "react";

/**
 * React Bits Magnet (JS + Tailwind).
 * Subtle pointer attraction; automatically disabled on touch devices and reduced motion.
 */
export default function Magnet({
  children,
  padding = 60,
  disabled = false,
  magnetStrength = 4,
  activeTransition = "transform 0.25s ease-out",
  inactiveTransition = "transform 0.4s ease-in-out",
  wrapperClassName = "",
  innerClassName = "",
}) {
  const [isActive, setIsActive] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [allowMagnet, setAllowMagnet] = useState(false);
  const magnetRef = useRef(null);

  useEffect(() => {
    if (disabled) {
      setAllowMagnet(false);
      return;
    }

    const isCoarse =
      window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    setAllowMagnet(!isCoarse && !prefersReduced);
  }, [disabled]);

  useEffect(() => {
    if (!allowMagnet) {
      setPosition({ x: 0, y: 0 });
      return;
    }

    const handleMouseMove = (e) => {
      const el = magnetRef.current;
      if (!el) return;

      const { left, top, width, height } = el.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;

      const distX = Math.abs(centerX - e.clientX);
      const distY = Math.abs(centerY - e.clientY);

      if (distX < width / 2 + padding && distY < height / 2 + padding) {
        setIsActive(true);
        const offsetX = (e.clientX - centerX) / magnetStrength;
        const offsetY = (e.clientY - centerY) / magnetStrength;
        setPosition({ x: offsetX, y: offsetY });
      } else {
        setIsActive(false);
        setPosition({ x: 0, y: 0 });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [allowMagnet, padding, magnetStrength]);

  return (
    <div ref={magnetRef} className={`inline-block ${wrapperClassName}`}>
      <div
        className={innerClassName}
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
          transition: isActive ? activeTransition : inactiveTransition,
          willChange: allowMagnet ? "transform" : "auto",
        }}
      >
        {children}
      </div>
    </div>
  );
}
