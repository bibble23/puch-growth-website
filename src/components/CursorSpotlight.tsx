import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

type Ripple = {
  id: number;
  x: number;
  y: number;
};

export function CursorSpotlight() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 120, damping: 24, mass: 0.3 });
  const smoothY = useSpring(y, { stiffness: 120, damping: 24, mass: 0.3 });
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${smoothX}px ${smoothY}px, rgba(30, 58, 47, 0.12), rgba(30, 58, 47, 0.04) 24%, rgba(244, 240, 232, 0) 70%)`;

  useEffect(() => {
    const handleMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };

    const handleDown = (event: PointerEvent) => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setRipples((current) => [...current, { id, x: event.clientX, y: event.clientY }]);
      window.setTimeout(() => {
        setRipples((current) => current.filter((ripple) => ripple.id !== id));
      }, 600);
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerdown", handleDown);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
    };
  }, [x, y]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[30] opacity-70"
        style={{ background: spotlight }}
      />

      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            aria-hidden="true"
            className="pointer-events-none fixed z-[31] h-3 w-3 rounded-full border border-[#355848]"
            style={{ left: ripple.x - 6, top: ripple.y - 6 }}
            initial={{ opacity: 0.6, scale: 0.2 }}
            animate={{ opacity: 0, scale: 8 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          />
        ))}
      </AnimatePresence>
    </>
  );
}
