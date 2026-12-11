"use client";

import {
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";

type ScrollMotionProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  translateY?: number;
  rotateBase?: number;
  rotateRange?: number;
  invert?: boolean;
};

export function ScrollMotion({
  children,
  className = "",
  style,
  translateY = 40,
  rotateBase = 0,
  rotateRange = 25,
  invert = false,
}: ScrollMotionProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const viewH = window.innerHeight || 1;
      const progress = 1 - Math.min(Math.max((rect.top + rect.height) / (viewH + rect.height), 0), 1);
      const dir = invert ? -1 : 1;
      const y = dir * translateY * (progress - 0.5) * 2;
      const rotate = rotateBase + dir * rotateRange * (progress - 0.5) * 2;
      node.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) rotate(${rotate.toFixed(2)}deg)`;
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [invert, rotateBase, rotateRange, translateY]);

  return (
    <div
      ref={ref}
      className={`will-change-transform ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
