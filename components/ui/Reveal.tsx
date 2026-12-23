import type { ReactNode } from "react";

/**
 * Section wrapper. Content renders in place, with no scroll-triggered entrance:
 * the page keeps its motion for the hero load and for things people do.
 * (`delay` is accepted for older call sites and ignored.)
 */
export function Reveal({
  children,
  className = "",
  as: Comp = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li";
}) {
  return <Comp className={className}>{children}</Comp>;
}

export function Stagger({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <ul className={className}>{children}</ul>;
}

export function StaggerItem({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <li className={className}>{children}</li>;
}
