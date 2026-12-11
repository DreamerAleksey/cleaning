import type { Metadata } from "next";

import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { company, processSteps } from "@/lib/content";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Как заказать уборку — 4 простых шага",
  description:
    "Заявка, расчёт стоимости по фото или после осмотра, уборка и оплата после проверки результата — как устроен процесс заказа клининга H2OClean в Минске.",
  path: "/process",
});

const howToJsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Как заказать уборку в H2OClean",
  url: absoluteUrl("/process"),
  step: processSteps.map((step, index) => ({
    "@type": "HowToStep",
    position: index + 1,
    name: step.title,
    text: step.text,
  })),
};

export default function ProcessPage() {
  return (
    <>
      <JsonLd data={howToJsonLd} />
      <PageHero
        eyebrow="Как мы работаем"
        title="Как заказать уборку"
        description={company.discountNote}
        breadcrumbs={[{ name: "Как мы работаем", path: "/process" }]}
      />
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <li key={step.title} className="rounded-[1.5rem] bg-[var(--color-card)] p-6">
              <p className="text-sm font-semibold text-[var(--color-brand)]">
                Шаг {index + 1}
              </p>
              <h2 className="mt-2 text-xl font-semibold">{step.title}</h2>
              <p className="mt-2 text-sm text-[var(--color-muted)]">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <Button href="/kontakty">Оформить заказ</Button>
        </div>
      </section>
    </>
  );
}
