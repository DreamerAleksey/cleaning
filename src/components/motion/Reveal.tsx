"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Animation = "fadeIn" | "fadeInUp" | "fadeInLeft" | "fadeInRight";

type RevealProps = {
  children: ReactNode;
  animation?: Animation;
  delay?: number;
  className?: string;
  style?: CSSProperties;
  as?: "div" | "li" | "article" | "section";
};

export function Reveal({
  children,
  animation = "fadeInUp",
  delay = 0,
  className = "",
  style,
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      className={`reveal reveal-${animation} ${visible ? "is-visible" : ""} ${className}`}
      style={{ ...style, transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
