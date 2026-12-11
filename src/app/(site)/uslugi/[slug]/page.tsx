import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { LeadForm } from "@/components/forms/LeadForm";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/icons";
import {
  company,
  formatPrice,
  formatPriceFrom,
  getServiceBySlug,
  services,
} from "@/lib/content";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/uslugi/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = services.filter((item) => item.slug !== service.slug);

  return (
    <>
      <JsonLd data={serviceJsonLd(service)} />
      <PageHero
        title={`${service.title} в Минске`}
        description={service.description}
        breadcrumbs={[
          { name: "Услуги", path: "/uslugi" },
          { name: service.title, path: `/uslugi/${service.slug}` },
        ]}
      />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 pb-10 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <div className="grid gap-8">
          <div className="rounded-[1.5rem] bg-[var(--color-card)] p-8">
            <h2 className="text-2xl font-semibold">Стоимость</h2>

            {service.contractual ? (
              <p className="mt-4 text-[var(--color-muted)]">
                Стоимость договорная — менеджер рассчитает после уточнения
                объёма работ.
              </p>
            ) : null}

            {service.prices ? (
              <ul className="mt-5 divide-y divide-black/5">
                {(
                  [
                    [1, "Однокомнатная квартира"],
                    [2, "Двухкомнатная квартира"],
                    [3, "Трёхкомнатная квартира"],
                    [4, "Четырёхкомнатная квартира"],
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
                  <span>Стандарт / генеральная (за створку)</span>
                  <span className="font-semibold">
                    {formatPrice(service.windowPrices.standard)}
                  </span>
                </li>
                <li className="flex justify-between py-3 text-sm">
                  <span>После ремонта (за створку)</span>
                  <span className="font-semibold">
                    {formatPrice(service.windowPrices.afterRepair)}
                  </span>
                </li>
              </ul>
            ) : null}

            <p className="mt-5 text-xs leading-relaxed text-[var(--color-muted)]">
              * {company.priceDisclaimer}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/#kalkulyator">Калькулятор</Button>
              <Button href="/kontakty" variant="secondary">
                Заказать
              </Button>
            </div>
          </div>

          <div className="rounded-[1.5rem] bg-[var(--color-card)] p-8">
            <h2 className="text-2xl font-semibold">Что входит в услугу</h2>
            <ul className="mt-5 grid gap-3">
              {service.includes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-soft)] text-[var(--color-brand)]">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-[var(--color-muted)]">
              Профессиональная химия и инвентарь — наши. Оплата после
              завершения работ. {company.discountNote}
            </p>
          </div>
        </div>
        <LeadForm title={`Заявка: ${service.title}`} />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold">Другие услуги</h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {related.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/uslugi/${item.slug}`}
                className="inline-flex rounded-full border border-[var(--color-ink)]/10 bg-[var(--color-card)] px-4 py-2 text-sm font-medium transition hover:border-[var(--color-brand)] hover:text-[var(--color-brand)]"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
