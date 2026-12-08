"use client";

import React, { useEffect, useRef } from "react";

interface ParallaxImageProps {
  src: string;
  alt?: string;
  height?: string;
  speed?: number;
  overlay?: boolean;
  children?: React.ReactNode;
}

export function ParallaxImage({ src, alt = "", height = "80vh", speed = 0.18, overlay = true, children }: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const img = imgRef.current;
    if (!container || !img) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight;
      // progress: 0 when section enters bottom of viewport, 1 when it leaves top
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      const range = rect.height * speed * 2;
      const offset = (progress - 0.5) * range;
      img.style.transform = `translateY(${offset}px) scale(${1 + speed * 2})`;
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [speed]);

  return (
    <div ref={containerRef} className="relative overflow-hidden" style={{ height }}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover will-change-transform"
        style={{ transform: `scale(${1 + speed * 2})` }}
      />
      {overlay && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, rgba(5,6,11,0.55) 0%, rgba(5,6,11,0.25) 50%, rgba(5,6,11,0.75) 100%)" }}
        />
      )}
      {children}
    </div>
  );
}
