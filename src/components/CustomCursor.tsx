"use client";

import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable on desktop / fine-pointer devices
    if (typeof window === "undefined" || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "BUTTON" ||
          target.tagName === "A" ||
          target.closest("button") ||
          target.closest("a") ||
          target.getAttribute("role") === "button" ||
          target.classList.contains("interactive") ||
          target.tagName === "CANVAS")
      ) {
        setIsPointer(true);
      } else {
        setIsPointer(false);
      }
    };

    const onMouseDown = () => setIsClicked(true);
    const onMouseUp = () => setIsClicked(false);
    const onMouseLeave = () => setIsVisible(false);

    // Smooth trailing ring follow with lerp
    const updateTrail = () => {
      setTrail((prev) => ({
        x: prev.x + (position.x - prev.x) * 0.18,
        y: prev.y + (position.y - prev.y) * 0.18,
      }));
      rafId = requestAnimationFrame(updateTrail);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(updateTrail);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, [position.x, position.y, isVisible]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]">
      {/* Outer fluid trailing ring with dynamic aura glow */}
      <div
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-500/70 dark:border-cyan-400/70 transition-[width,height,background-color] duration-200 ease-out shadow-[0_0_15px_rgba(56,189,248,0.35)] dark:shadow-[0_0_20px_rgba(56,189,248,0.5)]"
        style={{
          transform: `translate3d(${trail.x}px, ${trail.y}px, 0) scale(${isClicked ? 0.8 : isPointer ? 1.6 : 1})`,
          width: isPointer ? "48px" : "36px",
          height: isPointer ? "48px" : "36px",
          backgroundColor: isPointer ? "rgba(56, 189, 248, 0.12)" : "rgba(56, 189, 248, 0.04)",
        }}
      />

      {/* High-precision center core dot */}
      <div
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-900 dark:bg-white shadow-[0_0_10px_rgba(15,23,42,0.6)] dark:shadow-[0_0_12px_#38bdf8]"
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0) scale(${isClicked ? 1.4 : isPointer ? 0.6 : 1})`,
          width: "7px",
          height: "7px",
        }}
      />
    </div>
  );
}
