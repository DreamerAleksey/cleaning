"use client";

import { useEffect, useState } from "react";

import { Reveal } from "@/components/motion/Reveal";
import { ArrowRightIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reviews } from "@/lib/content";

const navButtonClass =
  "flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-ink)]/12 bg-[var(--color-card)] transition hover:border-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-[var(--color-card)]";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % reviews.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const visible = [
    reviews[index],
    reviews[(index + 1) % reviews.length],
  ];

  const prev = () =>
    setIndex((current) => (current - 1 + reviews.length) % reviews.length);
  const next = () => setIndex((current) => (current + 1) % reviews.length);

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeading
        eyebrow="Отзывы клиентов"
        title="Что говорят о H2OClean"
        action={
          <div className="flex gap-2">
            <button type="button" aria-label="Предыдущий отзыв" className={navButtonClass} onClick={prev}>
              <ArrowRightIcon className="h-5 w-5 rotate-180" />
            </button>
            <button type="button" aria-label="Следующий отзыв" className={navButtonClass} onClick={next}>
              <ArrowRightIcon className="h-5 w-5" />
            </button>
          </div>
        }
      />

      <Reveal animation="fadeInUp" delay={150} className="mt-10">
        <div
          className="grid gap-4 md:grid-cols-2"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {visible.map((review, i) => (
            <article
              key={`${review.author}-${index}-${i}`}
              className={`testimonial-card flex flex-col rounded-[2rem] px-7 py-8 sm:px-9 sm:py-10 ${
                i === 0
                  ? "bg-[var(--color-brand)] text-[var(--color-card)]"
                  : "card-soft"
              } ${i === 1 ? "hidden md:flex" : ""}`}
            >
              <div className="flex items-center justify-between">
                <p
                  aria-label="Оценка 5 из 5"
                  className={i === 0 ? "text-[var(--color-accent-soft)]" : "text-[var(--color-accent)]"}
                >
                  ★★★★★
                </p>
                <span
                  aria-hidden
                  className={`font-display text-6xl leading-[0.5] ${
                    i === 0 ? "text-white/20" : "text-[var(--color-brand)]/15"
                  }`}
                >
                  “
                </span>
              </div>
              <p
                className={`mt-6 flex-1 text-lg leading-relaxed ${
                  i === 0 ? "text-white/90" : "text-[var(--color-ink)]/80"
                }`}
              >
                {review.text}
              </p>
              <div
                className={`mt-8 flex items-center gap-3 border-t pt-6 ${
                  i === 0 ? "border-white/15" : "border-[var(--color-ink)]/8"
                }`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full text-sm font-semibold ${
                    i === 0
                      ? "bg-[var(--color-card)] text-[var(--color-brand)]"
                      : "bg-[var(--color-brand-soft)] text-[var(--color-brand)]"
                  }`}
                >
                  {review.author
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </div>
                <div>
                  <p className="font-semibold">{review.author}</p>
                  <p className={`text-sm ${i === 0 ? "text-white/60" : "text-[var(--color-muted)]"}`}>
                    Клиент
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {reviews.map((_, dot) => (
            <button
              key={dot}
              type="button"
              aria-label={`Отзыв ${dot + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                dot === index
                  ? "w-8 bg-[var(--color-brand)]"
                  : "w-2 bg-[var(--color-ink)]/15 hover:bg-[var(--color-ink)]/30"
              }`}
              onClick={() => setIndex(dot)}
            />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
