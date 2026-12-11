import type { Metadata } from "next";

import { LeadForm } from "@/components/forms/LeadForm";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { company } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Контакты — заказать уборку в Минске",
  description: `Заказать уборку в Минске: ${company.phoneDisplay}, Telegram, Viber. ${company.hours}. Перезвоним в течение 15 минут, скидка 5% на первый заказ с сайта.`,
  path: "/kontakty",
});

export default function ContactsPage() {
  return (
    <>
      <PageHero
        eyebrow="Контакты"
        title="Оформить заказ"
        description={company.orderCta}
        breadcrumbs={[{ name: "Контакты", path: "/kontakty" }]}
      />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 pb-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="rounded-[1.5rem] bg-[var(--color-card)] p-8">
          <h2 className="text-2xl font-semibold">Как связаться</h2>
          <dl className="mt-6 space-y-4 text-sm">
            <div>
              <dt className="text-[var(--color-muted)]">Телефон</dt>
              <dd className="mt-1 text-lg font-medium">
                <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
              </dd>
            </div>
            <div>
              <dt className="text-[var(--color-muted)]">Зона обслуживания</dt>
              <dd className="mt-1 text-lg font-medium">{company.city}</dd>
            </div>
            <div>
              <dt className="text-[var(--color-muted)]">Режим работы</dt>
              <dd className="mt-1 text-lg font-medium">{company.hours}</dd>
            </div>
            <div>
              <dt className="text-[var(--color-muted)]">Реквизиты</dt>
              <dd className="mt-1 text-[var(--color-muted)]">
                {company.legal.name}
                <br />
                УНП: {company.legal.unp}
              </dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={company.phoneHref}>Позвонить</Button>
            <Button href="/#kalkulyator" variant="secondary">
              Калькулятор
            </Button>
          </div>
          <p className="mt-6 text-sm font-medium text-[var(--color-brand)]">
            {company.discountNote}
          </p>
        </div>
        <LeadForm title="Отправить заявку" submitLabel="Отправить заявку" />
      </section>
    </>
  );
}
