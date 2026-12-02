import { useEffect, useRef, useState } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";

import type { StatCounterProps } from "./StatCounter.types";

export function StatCounter({
  value,
  label,
  description,
  prefix = "",
  suffix = "",
  duration = 1400,
  className = "",
  ...props
}: StatCounterProps) {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const supportsObserver = typeof IntersectionObserver !== "undefined";
  const showFinalValue = reduceMotion || !supportsObserver || duration <= 0;

  const easedProgress = 1 - Math.pow(1 - progress, 3);
  const currentValue = showFinalValue
    ? value
    : Math.round(value * easedProgress);

  useEffect(() => {
    const element = rootRef.current;

    if (!element || showFinalValue || progressRef.current >= 1) return;

    let frameId = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        observer.disconnect();

        const initialProgress = progressRef.current;
        const startTime = performance.now();

        function animate(time: number) {
          const elapsed = Math.max(0, time - startTime);
          const nextProgress = Math.min(
            initialProgress + elapsed / duration,
            1,
          );

          progressRef.current = nextProgress;
          setProgress(nextProgress);

          if (nextProgress < 1) {
            frameId = requestAnimationFrame(animate);
          }
        }

        frameId = requestAnimationFrame(animate);
      },
      { threshold: 0.35 },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [duration, showFinalValue]);

  return (
    <div
      ref={rootRef}
      className={`
        min-w-0
        ${className}
      `}
      {...props}
    >
      <p
        className="
          text-4xl
          font-semibold
          leading-none
          text-site-red

          md:text-5xl
        "
        aria-label={`${prefix}${value}${suffix}`}
      >
        <span aria-hidden="true">
          {prefix}
          {currentValue.toLocaleString("it-IT")}
          {suffix}
        </span>
      </p>

      <p
        className="
          mt-3
          font-semibold
          text-site-text
        "
      >
        {label}
      </p>

      {description && (
        <p
          className="
            mt-1
            text-sm
            text-site-muted
          "
        >
          {description}
        </p>
      )}
    </div>
  );
}