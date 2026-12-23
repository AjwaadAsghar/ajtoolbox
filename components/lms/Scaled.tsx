"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Renders children at a fixed design size and scales them to fit the available width,
 * so a detailed UI mock looks identical on a phone and a desktop.
 */
export function Scaled({
  width,
  height,
  children,
  className = "",
  label,
}: {
  width: number;
  height: number;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  useLayoutEffect(() => {
    const el = outer.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / width);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  return (
    <div
      ref={outer}
      className={`relative w-full overflow-hidden ${className}`}
      style={{ aspectRatio: `${width} / ${height}` }}
      role={label ? "img" : undefined}
      aria-label={label}
    >
      <div
        aria-hidden={label ? true : undefined}
        className="absolute left-0 top-0 origin-top-left transition-opacity duration-500"
        style={{ width, height, transform: `scale(${scale ?? 0})`, opacity: scale ? 1 : 0 }}
      >
        {children}
      </div>
    </div>
  );
}
