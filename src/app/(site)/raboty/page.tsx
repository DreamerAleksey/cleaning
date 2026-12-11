import type { Metadata } from "next";
import Link from "next/link";

import { QuoteModal } from "@/components/forms/QuoteModal";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { BeforeAfterSlider } from "@/components/works/BeforeAfterSlider";
import { company, portfolio } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Наши работы — фото уборки до и после",
  description:
    "Реальные результаты клининга H2OClean: мойка окон, чистка техники и поверхностей. Посмотрите сравнение до и после и закажите уборку в Минске.",
  path: "/raboty",
});

export default function WorksPage() {
  return (
    <>
      <PageHero
        eyebrow="Наши работы"
        title="Результат, который видно без слов"
        description="Проведите полоску по фото — слева состояние до уборки, справа после. Так проще понять, какой порядок мы оставляем."
        breadcrumbs={[{ name: "Наши работы", path: "/raboty" }]}
      />

      <section className="mx-auto max-w-3xl px-4 pb-10 sm:px-6 lg:px-8">
        <Reveal animation="fadeInUp">
          <article className="space-y-5 text-base leading-relaxed text-[var(--color-muted)]">
            <p>
              <strong className="font-semibold text-[var(--color-ink)]">
                H2OClean
              </strong>{" "}
              — клининговая служба в Минске, где важен не «отчёт для галочки», а
              чистый дом, в который приятно вернуться. Мы берёмся за
              поддерживающую и генеральную уборку, уборку после ремонта и мойку
              окон — и доводим работу до видимого результата.
            </p>
            <p>
              На этой странице собраны реальные примеры: окна без разводов,
              холодильник без налёта, плитка без известкового следа, духовка без
              нагара. Сравните «до» и «после» сами — так честнее любых обещаний
              в рекламе.
            </p>
            <p>
              Работаем аккуратно с мебелью и отделкой, приезжаем вовремя и
              согласовываем стоимость до начала уборки — после осмотра или по
              фото/видео помещения.{" "}
              {company.discountNote} Если нужна уборка квартиры, дома или офиса —
              оставьте заявку или позвоните{" "}
              <a
                href={company.phoneHref}
                className="font-semibold text-[var(--color-brand)] underline-offset-4 hover:underline"
              >
                {company.phoneDisplay}
              </a>
              .
            </p>
          </article>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          {portfolio.map((item, index) => (
            <Reveal
              key={item.slug}
              animation="fadeInUp"
              delay={80 + index * 70}
              className="card-soft overflow-hidden rounded-[2rem] p-3 sm:p-4"
            >
              <BeforeAfterSlider
                beforeSrc={item.before}
                afterSrc={item.after}
                beforeAlt={`${item.title} — до уборки`}
                afterAlt={`${item.title} — после уборки`}
                title={item.title}
              />
              <div className="px-2 pb-3 pt-5 sm:px-3">
                <h2 className="text-xl font-semibold tracking-tight text-[var(--color-ink)]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal
          animation="fadeInUp"
          delay={200}
          className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-[var(--color-brand-strong)] px-6 py-8 text-[var(--color-card)] sm:flex-row sm:items-center sm:px-10"
        >
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-soft)]">
              Хотите такой же результат?
            </p>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Закажите уборку — и сравните сами
            </p>
            <p className="mt-2 text-sm text-white/70">
              Перезвоним в течение 15 минут, уточним детали и рассчитаем
              стоимость без сюрпризов.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <QuoteModal variant="light" withArrow label="Заказать уборку" />
            <Button href="/ceny" variant="ghost" className="!border-white/25 !text-white hover:!bg-white/10">
              Смотреть цены
            </Button>
          </div>
        </Reveal>

        <p className="mt-8 text-center text-sm text-[var(--color-muted)]">
          Больше о формате работы — на странице{" "}
          <Link href="/process" className="font-medium text-[var(--color-brand)] underline-offset-4 hover:underline">
            Как мы работаем
          </Link>
          , услуги и прайс — в разделе{" "}
          <Link href="/uslugi" className="font-medium text-[var(--color-brand)] underline-offset-4 hover:underline">
            Услуги
          </Link>
          .
        </p>
      </section>
    </>
  );
}
