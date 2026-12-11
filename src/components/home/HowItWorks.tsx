import Image from "next/image";

import { Reveal } from "@/components/motion/Reveal";
import { ScrollMotion } from "@/components/motion/ScrollMotion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/lib/content";

function Arrow() {
  return (
    <div
      className="how-arrow hidden items-center justify-center text-[var(--color-brand)] lg:flex"
      aria-hidden
    >
      <svg width="56" height="24" viewBox="0 0 56 24" fill="none">
        <path
          d="M2 12c10-8 20-8 30 0s16 8 22 2"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M48 8l6 5-4 6"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeading
        align="center"
        eyebrow="Как мы работаем"
        title="От заявки до оплаты"
      />

      <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
        {processSteps.map((step, index) => (
          <div key={step.title} className="contents">
            <Reveal
              animation="fadeIn"
              delay={index * 150}
              className="relative flex flex-col items-center text-center"
            >
              <div className="relative">
                <div className="flex h-28 w-28 items-center justify-center rounded-full border-8 border-[var(--color-card)] bg-[var(--color-brand-soft)] font-display text-3xl font-semibold text-[var(--color-brand)] shadow-[0_20px_40px_-20px_rgba(28,27,25,0.35)] transition duration-300 hover:bg-[var(--color-brand)] hover:text-[var(--color-card)]">
                  {index + 1}
                </div>
                {index > 0 ? (
                  <ScrollMotion
                    className="pointer-events-none absolute -right-3 -top-2"
                    translateY={14}
                    rotateBase={index % 2 === 0 ? -10 : 12}
                    rotateRange={16}
                  >
                    <Image
                      src={index % 2 === 0 ? "/decor/leaf-3.webp" : "/decor/leaf-2.webp"}
                      alt=""
                      width={48}
                      height={48}
                      className="h-auto w-8"
                    />
                  </ScrollMotion>
                ) : null}
              </div>
              <h3 className="mt-5 text-xl font-semibold text-[var(--color-ink)]">
                {step.title}
              </h3>
              <p className="mt-2 max-w-[220px] text-sm leading-relaxed text-[var(--color-muted)]">
                {step.text}
              </p>
            </Reveal>
            {index < processSteps.length - 1 ? (
              <Reveal animation="fadeIn" delay={index * 150 + 80}>
                <Arrow />
              </Reveal>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
