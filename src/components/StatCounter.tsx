"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface StatCounterProps {
  target: number;
  suffix?: string;
  label: string;
  sublabel?: string;
}

export function StatCounter({ target, suffix = "", label, sublabel }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 1200;
    const startTime = performance.now();

    function easeOutQuart(t: number) {
      return 1 - Math.pow(1 - t, 4);
    }

    function animate(currentTime: number) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutQuart(progress);

      setCount(Math.round(easedProgress * target));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    }

    requestAnimationFrame(animate);
  }, [isInView, target]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-7xl md:text-8xl lg:text-[96px] text-ink tabular-nums leading-none">
        {count}
        {suffix}
      </div>
      <div className="mt-4 eyebrow text-stone">{label}</div>
      {sublabel && <div className="mt-1 eyebrow text-stone/70">{sublabel}</div>}
    </div>
  );
}
