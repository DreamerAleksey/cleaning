import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { company, formatPrice, formatPriceFrom, services } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Цены на уборку квартир и мойку окон в Минске",
  description:
    "Прайс H2OClean: поддерживающая уборка от 95 руб., генеральная от 270 руб., после ремонта от 280 руб., мойка окон от 25 руб./створка. Скидка 5% на первый заказ.",
  path: "/ceny",
});

export default function PricesPage() {
  return (
    <>
      <PageHero
        eyebrow="Прайс"
        title="Цены на уборку в Минске"
        description={`${company.priceFrom} Стоимость обсуждаем заранее — без скрытых доплат.`}
        breadcrumbs={[{ name: "Цены", path: "/ceny" }]}
      />
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.slug}
              className="rounded-[1.5rem] bg-[var(--color-card)] p-6 shadow-[0_12px_40px_rgba(0,0,0,0.04)]"
            >
              <h2 className="text-2xl font-semibold">
                <Link href={`/uslugi/${service.slug}`} className="hover:underline">
                  {service.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                {service.description}
              </p>

              {service.contractual ? (
                <p className="mt-5 font-semibold">Договорная</p>
              ) : null}

              {service.prices ? (
                <ul className="mt-5 divide-y divide-black/5">
                  {(
                    [
                      [1, "1-комнатная"],
                      [2, "2-комнатная"],
                      [3, "3-комнатная"],
                      [4, "4-комнатная"],
                    ] as const
                  ).map(([rooms, label]) => (
                    <li
                      key={rooms}
                      className="flex items-center justify-between gap-4 py-3 text-sm"
                    >
                      <span>{label}</span>
                      <span className="font-semibold">
                        {formatPriceFrom(service.prices![rooms])}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {service.windowPrices ? (
                <ul className="mt-5 divide-y divide-black/5">
                  <li className="flex justify-between py-3 text-sm">
                    <span>Стандарт / генеральная</span>
                    <span className="font-semibold">
                      {formatPrice(service.windowPrices.standard)} / створка
                    </span>
                  </li>
                  <li className="flex justify-between py-3 text-sm">
                    <span>После ремонта</span>
                    <span className="font-semibold">
                      {formatPrice(service.windowPrices.afterRepair)} / створка
                    </span>
                  </li>
                </ul>
              ) : null}
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm leading-relaxed text-[var(--color-muted)]">
          * Указаны минимальные цены. {company.priceDisclaimer}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/#kalkulyator">Рассчитать стоимость</Button>
          <Button href="/kontakty" variant="secondary">
            Оформить заказ
          </Button>
        </div>
      </section>
    </>
  );
}
