"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";

interface ImageData {
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface BeforeAfterSliderProps {
  beforeImage: ImageData;
  afterImage: ImageData;
  initialPosition?: number;
  aspectRatio?: string;
  caption?: string;
  hoverFollow?: boolean;
  className?: string;
  priority?: boolean;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  initialPosition = 50,
  aspectRatio = "16/10",
  caption,
  hoverFollow = true,
  className = "",
  priority = false,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const committedPosition = useRef(initialPosition);
  const [isFocused, setIsFocused] = useState(false);

  const rawPosition = useMotionValue(initialPosition);
  const smoothPosition = useSpring(rawPosition, {
    stiffness: 300,
    damping: 30,
  });

  const clipPath = useTransform(smoothPosition, (v) => `inset(0 ${100 - v}% 0 0)`);
  const beforeLabelOpacity = useTransform(smoothPosition, [0, 15], [0, 1]);
  const afterLabelOpacity = useTransform(smoothPosition, [85, 100], [0, 1]);
  const handleLeft = useTransform(smoothPosition, (v) => `${v}%`);

  const getPositionFromEvent = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return initialPosition;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      return Math.max(0, Math.min(100, (x / rect.width) * 100));
    },
    [initialPosition]
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      isDragging.current = true;
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
      const pos = getPositionFromEvent(e.clientX);
      rawPosition.set(pos);
      committedPosition.current = pos;
    },
    [getPositionFromEvent, rawPosition]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (isDragging.current) {
        const pos = getPositionFromEvent(e.clientX);
        rawPosition.set(pos);
        committedPosition.current = pos;
      } else if (hoverFollow) {
        const pos = getPositionFromEvent(e.clientX);
        rawPosition.set(pos);
      }
    },
    [getPositionFromEvent, hoverFollow, rawPosition]
  );

  const handlePointerUp = useCallback(() => {
    isDragging.current = false;
  }, []);

  const handlePointerLeave = useCallback(() => {
    if (!isDragging.current) {
      rawPosition.set(committedPosition.current);
    }
    isDragging.current = false;
  }, [rawPosition]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      let newPos = committedPosition.current;
      if (e.key === "ArrowLeft") newPos = Math.max(0, newPos - 5);
      else if (e.key === "ArrowRight") newPos = Math.min(100, newPos + 5);
      else if (e.key === "Home") newPos = 0;
      else if (e.key === "End") newPos = 100;
      else return;
      e.preventDefault();
      rawPosition.set(newPos);
      committedPosition.current = newPos;
    },
    [rawPosition]
  );

  return (
    <div className={className}>
      <div
        ref={containerRef}
        className="relative overflow-hidden cursor-ew-resize select-none"
        style={{ aspectRatio }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        role="slider"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(committedPosition.current)}
        aria-label="Before and after comparison slider"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      >
        {/* After image (base layer) */}
        <Image
          src={afterImage.src}
          alt={afterImage.alt}
          width={afterImage.width}
          height={afterImage.height}
          className="absolute inset-0 w-full h-full object-cover"
          priority={priority}
        />

        {/* Before image (clipped layer) */}
        <motion.div className="absolute inset-0" style={{ clipPath }}>
          <Image
            src={beforeImage.src}
            alt={beforeImage.alt}
            width={beforeImage.width}
            height={beforeImage.height}
            className="absolute inset-0 w-full h-full object-cover"
            priority={priority}
          />
        </motion.div>

        {/* Before label */}
        <motion.div
          className="absolute top-4 left-4 z-10"
          style={{ opacity: beforeLabelOpacity }}
        >
          <span className="eyebrow text-bone bg-ink/60 px-2 py-1 rounded-[2px]">
            Before
          </span>
        </motion.div>

        {/* After label */}
        <motion.div
          className="absolute top-4 right-4 z-10"
          style={{ opacity: afterLabelOpacity }}
        >
          <span className="eyebrow text-bone bg-ink/60 px-2 py-1 rounded-[2px]">
            After
          </span>
        </motion.div>

        {/* Divider line */}
        <motion.div
          className="absolute top-0 bottom-0 z-20 w-[2px] bg-brass -translate-x-1/2"
          style={{ left: handleLeft }}
        />

        {/* Handle */}
        <motion.div
          className={`absolute top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 w-10 h-10 md:w-10 md:h-10 rounded-full bg-bone border-2 border-brass flex items-center justify-center ${
            isFocused ? "ring-2 ring-brass ring-offset-2" : ""
          }`}
          style={{ left: handleLeft }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-brass">
            <path d="M5 3L2 8L5 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M11 3L14 8L11 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      </div>

      {caption && (
        <p className="mt-3 text-sm text-stone">{caption}</p>
      )}
    </div>
  );
}
