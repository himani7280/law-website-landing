"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [big, setBig] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 700, damping: 45, mass: 0.25 });
  const sy = useSpring(y, { stiffness: 700, damping: 45, mass: 0.25 });

  useEffect(() => {
    // Only enable cursor on devices with fine pointer (mouse/trackpad) and desktop screens
    if (typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(pointer: fine) and (min-width: 768px)");
    if (!isFinePointer.matches) return;

    setMounted(true);

    const updatePosition = (clientX: number, clientY: number, target: EventTarget | null) => {
      x.set(clientX);
      y.set(clientY);
      setVisible(true);
      const isInteractive = !!(target as HTMLElement)?.closest?.(
        "a, button, input, select, textarea, [role='button'], label"
      );
      setBig(isInteractive);
    };

    const handlePointerMove = (e: PointerEvent) => {
      updatePosition(e.clientX, e.clientY, e.target);
    };

    const handleMouseMove = (e: MouseEvent) => {
      updatePosition(e.clientX, e.clientY, e.target);
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    const handleMouseEnter = () => {
      setVisible(true);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [x, y]);

  if (!mounted) return null;

  return (
    <motion.div
      style={{
        x: sx,
        y: sy,
        translateX: "-50%",
        translateY: "-50%",
      }}
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block"
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        animate={{
          scale: big ? 2.3 : 1,
          opacity: big ? 0.75 : 1,
        }}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
        className="h-2.5 w-2.5 rounded-full bg-[#d9b36c] shadow-[0_0_0_1.5px_#12060c,0_0_0_3px_rgba(255,255,255,0.9)]"
      />
    </motion.div>
  );
}
