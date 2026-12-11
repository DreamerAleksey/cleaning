import { LeafIcon } from "@/components/decor/LeafIcon";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollMotion } from "@/components/motion/ScrollMotion";
import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/icons";
import { whyUs } from "@/lib/content";

export function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="why-choose relative overflow-hidden rounded-[2.3rem] bg-[var(--color-brand-strong)] px-6 py-14 text-[var(--color-card)] sm:px-10 lg:px-14 lg:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(217,207,192,0.16),transparent_60%)]"
        />

        <ScrollMotion
          className="pointer-events-none absolute -left-4 top-16 text-[var(--color-accent)]/25 sm:left-2"
          translateY={20}
          rotateBase={-12}
          rotateRange={28}
          invert
        >
          <Reveal animation="fadeInLeft" delay={200}>
            <LeafIcon flip className="h-[9rem] w-[9rem] sm:h-[11rem] sm:w-[11rem]" />
          </Reveal>
        </ScrollMotion>

        <ScrollMotion
          className="pointer-events-none absolute -right-2 top-20 text-[var(--color-accent)]/25 sm:right-6"
          translateY={16}
          rotateBase={10}
          rotateRange={22}
        >
          <Reveal animation="fadeInRight" delay={300}>
            <LeafIcon className="h-[5.5rem] w-[5.5rem] sm:h-[6.5rem] sm:w-[6.5rem]" />
          </Reveal>
        </ScrollMotion>

        <div className="relative z-10 text-center">
          <Reveal animation="fadeIn" delay={50}>
            <p className="eyebrow !text-[var(--color-accent-soft)]">
              Почему выбирают нас
            </p>
          </Reveal>
          <Reveal animation="fadeInUp" delay={100}>
            <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-5xl sm:leading-[1.1]">
              Честно, вовремя и до видимого результата
            </h2>
          </Reveal>
        </div>

        <div className="relative z-10 mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((feature, index) => (
            <Reveal
              key={feature.title}
              animation="fadeInUp"
              delay={450 + index * 50}
              className="group rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white/[0.1]"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-accent)] text-[var(--color-ink)] transition group-hover:bg-[var(--color-card)]">
                  <CheckIcon className="h-5 w-5" />
                </span>
                <span className="font-display text-sm font-semibold text-white/40">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-6 text-lg font-semibold text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                {feature.text}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal
          animation="fadeInUp"
          delay={750}
          className="relative z-10 mt-10 flex justify-center"
        >
          <Button href="/kontakty" variant="light" withArrow>
            Оформить заказ
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
