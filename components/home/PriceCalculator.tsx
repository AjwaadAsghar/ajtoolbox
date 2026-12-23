"use client";

import { useEffect, useId, useRef, useState } from "react";
import { formatIn, useCurrency } from "./Currency";

const PRICE = 1000;
const MIN = 20;
const MAX = 2000;

/** Slider position (0 to 100) to a student count, on a curve so small academies get fine control. */
function studentsAt(pos: number) {
  const raw = MIN * (MAX / MIN) ** (pos / 100);
  const step = raw < 100 ? 5 : raw < 500 ? 10 : 50;
  return Math.round(raw / step) * step;
}
const posFor = (n: number) => (100 * Math.log(n / MIN)) / Math.log(MAX / MIN);

/** Eases a number towards its target, so the price per student glides instead of jumping. */
function useTween(target: number, ms = 450) {
  const [value, setValue] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setValue(target);
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      const v = a + (target - a) * (1 - (1 - t) ** 3);
      from.current = v;
      setValue(v);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return value;
}

/** "How many students do you have?" and what the one-time fee works out to per student. */
export function PriceCalculator() {
  const [pos, setPos] = useState(posFor(150));
  const students = studentsAt(pos);
  const perStudent = useTween(PRICE / students);
  const id = useId();
  const { code } = useCurrency();

  return (
    <div className="calc">
      <label htmlFor={id} className="block text-lg">
        How many students do you have?
      </label>
      <p className="mt-6 flex items-baseline gap-3">
        <span className="calc-students tabular-nums">{students.toLocaleString("en-US")}</span>
        <span className="text-muted">students</span>
      </p>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        step={0.5}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-valuetext={`${students} students`}
        className="calc-range mt-5"
        style={{ "--p": `${pos}%` } as React.CSSProperties}
      />
      <div className="mt-2 flex justify-between text-xs text-dim">
        <span>{MIN}</span>
        <span>{MAX.toLocaleString("en-US")}</span>
      </div>

      <div className="mt-10 border-t border-line pt-8" aria-live="polite">
        <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="calc-per tabular-nums">{formatIn(code, perStudent)}</span>
          <span className="calc-note">per student, once</span>
        </p>
        <p className="mt-5 max-w-sm leading-relaxed text-muted">
          Many course platforms charge for every student, every month. Here you pay once, and adding students costs nothing more.
        </p>
      </div>
    </div>
  );
}
