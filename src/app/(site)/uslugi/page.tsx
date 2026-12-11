import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/layout/PageHero";
import { company, formatPriceFrom, services } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Клининговые услуги в Минске — уборка квартир, домов и офисов",
  description:
    "Услуги H2OClean в Минске: поддерживающая и генеральная уборка, уборка после ремонта и стройки, мойка окон. Профессиональная химия и инвентарь, выезд в удобное время.",
  path: "/uslugi",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Наши услуги"
        title="Клининговые услуги в Минске"
        description={company.servicesIntro}
        breadcrumbs={[{ name: "Услуги", path: "/uslugi" }]}
      />
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/uslugi/${service.slug}`}
              className="rounded-[1.5rem] bg-[var(--color-card)] p-6 shadow-[0_12px_40px_rgba(0,0,0,0.04)] transition hover:-translate-y-0.5"
            >
              <h2 className="text-xl font-semibold">{service.title}</h2>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                {service.description}
              </p>
              <p className="mt-4 text-sm font-semibold text-[var(--color-brand)]">
                {service.contractual
                  ? "Договорная"
                  : service.prices
                    ? formatPriceFrom(service.prices[1])
                    : service.windowPrices
                      ? `За створку от ${service.windowPrices.standard} руб.`
                      : null}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
