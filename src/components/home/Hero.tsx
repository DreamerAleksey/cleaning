import Image from "next/image";

import { Reveal } from "@/components/motion/Reveal";
import { ScrollMotion } from "@/components/motion/ScrollMotion";
import { QuoteModal } from "@/components/forms/QuoteModal";
import { Button } from "@/components/ui/Button";
import { CheckIcon, ClockIcon, PhoneIcon } from "@/components/ui/icons";
import { company, highlights } from "@/lib/content";

export function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-6 pt-4 sm:px-6 lg:px-8">
      <div className="hero-shell relative overflow-hidden rounded-[2.3rem]">
        <Image
          src="/hero/cleaner.webp"
          alt="Клинер H2OClean выполняет уборку квартиры в Минске"
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1200px"
          className="object-cover object-[78%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/15 via-transparent to-transparent" />

        <div className="relative grid min-h-[420px] items-center gap-6 px-5 py-8 sm:px-8 lg:min-h-[640px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:px-10 lg:py-12">
          <Reveal animation="fadeInUp" className="hero-card relative z-10 max-w-xl p-7 sm:p-9 lg:p-11">
            <p className="inline-flex items-center gap-2 rounded-full bg-[var(--color-brand-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--color-brand)]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--color-brand)]" />
              −5% на первый заказ с сайта
            </p>
            <h1 className="mt-5 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl lg:text-[2.9rem] lg:leading-[1.06]">
              {company.headline}
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--color-muted)]">
              {company.heroLead}
            </p>

            <div className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-3">
              <p className="font-display text-3xl font-semibold text-[var(--color-brand)]">
                {company.priceFrom}
              </p>
              <p className="inline-flex items-center gap-1.5 pb-1 text-sm text-[var(--color-muted)]">
                <ClockIcon className="h-4 w-4 text-[var(--color-accent)]" />
                {company.hours}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <QuoteModal label="Заказать уборку" withArrow />
              <Button href={company.phoneHref} variant="secondary">
                <PhoneIcon className="h-4 w-4" />
                Позвонить
              </Button>
            </div>

            <ul className="mt-8 grid gap-2 border-t border-[var(--color-ink)]/8 pt-6 sm:grid-cols-3">
              {highlights.map((item) => (
                <li key={item.title} className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand)] text-[var(--color-card)]">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-medium leading-snug text-[var(--color-ink)]/80">
                    {item.title}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="pointer-events-none absolute inset-0 z-[5] hidden md:block lg:relative lg:inset-auto lg:min-h-[280px]">
            <ScrollMotion
              className="absolute right-[18%] top-[10%] lg:left-[8%] lg:right-auto lg:top-[8%]"
              translateY={28}
              rotateBase={0}
              rotateRange={6}
            >
              <Reveal animation="fadeIn" delay={200}>
                <Image
                  src="/decor/leaf-2.webp"
                  alt=""
                  width={61}
                  height={100}
                  className="h-auto w-9 drop-shadow-sm lg:w-10"
                />
              </Reveal>
            </ScrollMotion>

            <ScrollMotion
              className="absolute right-[8%] top-[28%] lg:left-[2%] lg:right-auto lg:top-[22%]"
              translateY={36}
              rotateBase={-25}
              rotateRange={18}
              invert
            >
              <Reveal animation="fadeInLeft" delay={100}>
                <Image
                  src="/decor/leaf-1.webp"
                  alt=""
                  width={174}
                  height={155}
                  className="h-auto w-[5.5rem] drop-shadow-md lg:w-[7.5rem]"
                />
              </Reveal>
            </ScrollMotion>

            <ScrollMotion
              className="absolute bottom-[18%] right-[22%] lg:bottom-auto lg:left-[18%] lg:right-auto lg:top-[48%]"
              translateY={42}
              rotateBase={8}
              rotateRange={12}
            >
              <Reveal animation="fadeIn" delay={250}>
                <Image
                  src="/decor/leaf-3.webp"
                  alt=""
                  width={116}
                  height={104}
                  className="h-auto w-14 drop-shadow-sm lg:w-[4.5rem]"
                />
              </Reveal>
            </ScrollMotion>
          </div>
        </div>
      </div>
    </section>
  );
}
