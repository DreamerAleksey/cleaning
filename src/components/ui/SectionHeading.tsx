import type { ReactNode } from "react";

import { Reveal } from "@/components/motion/Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  action?: ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={`flex flex-col gap-6 ${
        centered ? "items-center text-center" : "lg:flex-row lg:items-end lg:justify-between"
      }`}
    >
      <div className={centered ? "max-w-3xl" : "max-w-2xl"}>
        <Reveal animation="fadeIn" delay={50}>
          <p className="eyebrow">{eyebrow}</p>
        </Reveal>
        <Reveal animation="fadeInUp" delay={100}>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-[2.6rem] sm:leading-[1.1]">
            {title}
          </h2>
          {description ? (
            <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">
              {description}
            </p>
          ) : null}
        </Reveal>
      </div>
      {action ? (
        <Reveal animation="fadeInUp" delay={150} className="shrink-0">
          {action}
        </Reveal>
      ) : null}
    </div>
  );
}
