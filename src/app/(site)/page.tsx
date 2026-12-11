import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Calculator } from "@/components/calculator/Calculator";
import { LeadForm } from "@/components/forms/LeadForm";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { ArrowUpRightIcon, CheckIcon, PhoneIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  company,
  faqs,
  formatPriceFrom,
  highlights,
  services,
  team,
} from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Клининг в Минске — уборка квартир и мойка окон от 95 руб. | H2OClean",
  description: company.description,
  path: "/",
  absoluteTitle: true,
});

function servicePrice(service: (typeof services)[number]) {
  if (service.contractual) return "Договорная";
  if (service.prices) return formatPriceFrom(service.prices[1]);
  if (service.windowPrices)
    return `от ${service.windowPrices.standard} руб. / створка`;
  return null;
}

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
          <div>
            <Reveal animation="fadeIn" delay={50}>
              <p className="eyebrow">О нас</p>
            </Reveal>
            <Reveal animation="fadeInUp" delay={100}>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-[2.6rem] sm:leading-[1.1]">
                Клининг без пафоса — с реальной чистотой
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[var(--color-muted)]">
                {company.about}
              </p>
            </Reveal>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {highlights.map((item, index) => (
                <Reveal
                  key={item.title}
                  animation="fadeInUp"
                  delay={150 + index * 60}
                  className="card-soft rounded-[1.5rem] p-5"
                >
                  <span className="font-display text-3xl font-semibold text-[var(--color-accent)]">
                    0{item.step}
                  </span>
                  <p className="mt-2 text-sm font-semibold leading-snug">
                    {item.title}
                  </p>
                </Reveal>
              ))}
            </ul>
            <Reveal
              animation="fadeInUp"
              delay={300}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Button href="/uslugi" withArrow>
                Все услуги
              </Button>
              <a
                href={company.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-brand)] underline-offset-4 hover:underline"
              >
                <PhoneIcon className="h-4 w-4" />
                {company.phoneDisplay}
              </a>
            </Reveal>
          </div>
          <Reveal animation="fadeInRight" delay={150}>
            <LeadForm title="Быстрая заявка" />
          </Reveal>
        </div>
      </section>

      <section className="bg-[var(--color-surface)] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Наши услуги"
            title="Что мы делаем"
            description={company.servicesIntro}
            action={
              <Button href="/ceny" variant="secondary">
                Смотреть все цены
              </Button>
            }
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal
                key={service.slug}
                animation="fadeInUp"
                delay={120 + index * 60}
                className={index === 0 ? "lg:row-span-2" : ""}
              >
                <Link
                  href={`/uslugi/${service.slug}`}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-7 transition duration-300 hover:-translate-y-1 ${
                    index === 0
                      ? "bg-[var(--color-brand)] text-[var(--color-card)]"
                      : "card-soft hover:shadow-[0_30px_60px_-30px_rgba(28,27,25,0.35)]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`font-display text-sm font-semibold ${
                        index === 0 ? "text-white/50" : "text-[var(--color-muted)]"
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition duration-300 group-hover:rotate-45 ${
                        index === 0
                          ? "bg-[var(--color-card)] text-[var(--color-brand)]"
                          : "bg-[var(--color-surface)] text-[var(--color-ink)] group-hover:bg-[var(--color-brand)] group-hover:text-[var(--color-card)]"
                      }`}
                    >
                      <ArrowUpRightIcon className="h-5 w-5" />
                    </span>
                  </div>
                  <h3
                    className={`mt-8 text-2xl font-semibold tracking-tight ${
                      index === 0 ? "text-white lg:text-3xl" : ""
                    }`}
                  >
                    {service.title}
                  </h3>
                  <p
                    className={`mt-3 flex-1 text-sm leading-relaxed ${
                      index === 0 ? "text-white/75" : "text-[var(--color-muted)]"
                    }`}
                  >
                    {service.description}
                  </p>
                  <p
                    className={`mt-6 inline-flex w-fit rounded-full px-4 py-2 text-sm font-semibold ${
                      index === 0
                        ? "bg-white/10 text-white"
                        : "bg-[var(--color-brand-soft)] text-[var(--color-brand)]"
                    }`}
                  >
                    {servicePrice(service)}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="kalkulyator"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <Reveal animation="fadeIn" delay={50}>
              <p className="eyebrow">Калькулятор</p>
            </Reveal>
            <Reveal animation="fadeInUp" delay={100}>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-[2.6rem] sm:leading-[1.1]">
                Узнайте стоимость за минуту
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">
                Выберите тип уборки, количество комнат и окон — ориентировочная
                цена посчитается сразу. {company.discountNote}
              </p>
            </Reveal>
            <ul className="mt-6 space-y-3">
              {[
                "Точная цена — после осмотра или по фото/видео",
                "Профессиональная химия и инвентарь — наши",
                "Перезвоним в течение 15 минут",
              ].map((text, index) => (
                <Reveal
                  key={text}
                  animation="fadeInUp"
                  delay={150 + index * 50}
                  className="flex items-center gap-3 text-sm font-medium"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-soft)] text-[var(--color-brand)]">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  {text}
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal animation="fadeInUp" delay={150}>
            <Calculator />
          </Reveal>
        </div>
      </section>

      <WhyChooseUs />

      <Testimonials />

      <HowItWorks />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Наши работники"
          title="Команда H2OClean"
          description="Опытные специалисты, которым можно доверить ключи от дома."
          action={
            <Button href="/raboty" variant="secondary">
              Смотреть наши работы
            </Button>
          }
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, index) => (
            <Reveal key={member.name} animation="fadeInUp" delay={120 + index * 60}>
              <div className="card-soft group flex h-full flex-col overflow-hidden rounded-[1.75rem] transition duration-300 hover:-translate-y-1">
                <div className="relative aspect-square overflow-hidden bg-[var(--color-brand-soft)]">
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 text-center">
                  <p className="font-semibold">{member.name}</p>
                  <p className="mt-1 text-sm text-[var(--color-muted)]">
                    {member.experience}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8 lg:pb-20">
        <SectionHeading
          eyebrow="Вопросы и ответы"
          title="Частые вопросы об уборке"
          action={
            <Button href="/faq" variant="secondary">
              Все вопросы
            </Button>
          }
        />
        <div className="mt-10 grid gap-3 lg:grid-cols-2">
          {faqs.slice(0, 6).map((item) => (
            <details
              key={item.q}
              className="card-soft group rounded-[1.5rem] px-6 py-5"
            >
              <summary className="cursor-pointer list-none font-semibold">
                {item.q}
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <div className="grid gap-8 overflow-hidden rounded-[2.3rem] bg-[var(--color-accent-soft)] p-6 sm:p-10 lg:grid-cols-2 lg:items-center lg:p-14">
          <div>
            <Reveal animation="fadeIn" delay={50}>
              <p className="eyebrow">Связаться с нами</p>
            </Reveal>
            <Reveal animation="fadeInUp" delay={100}>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-[2.6rem] sm:leading-[1.1]">
                Остались вопросы?
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--color-ink)]/70">
                Позвоните, напишите в мессенджер или оставьте заявку — менеджер
                ответит в течение 15 минут.
              </p>
            </Reveal>
            <Reveal
              animation="fadeInUp"
              delay={150}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href={company.phoneHref}
                className="inline-flex items-center gap-3 font-display text-2xl font-semibold text-[var(--color-brand-strong)]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-brand)] text-[var(--color-card)]">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                {company.phoneDisplay}
              </a>
              <SocialLinks tone="dark" />
            </Reveal>
          </div>
          <Reveal animation="fadeInRight" delay={150}>
            <LeadForm title="Напишите нам" submitLabel="Отправить" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
