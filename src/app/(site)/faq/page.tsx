import type { Metadata } from "next";

import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqs } from "@/lib/content";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Вопросы и ответы об уборке квартир в Минске",
  description:
    "Сколько стоит уборка, как формируется цена, нужно ли быть дома, чем убираем и когда оплата — ответы на частые вопросы о клининге H2OClean.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd()} />
      <PageHero
        eyebrow="FAQ"
        title="Частые вопросы об уборке"
        description="Собрали ответы на вопросы, которые клиенты задают чаще всего. Не нашли свой — позвоните или напишите в мессенджер."
        breadcrumbs={[{ name: "Вопросы и ответы", path: "/faq" }]}
      />
      <section className="mx-auto max-w-3xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="space-y-3">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-[1.25rem] bg-[var(--color-card)] px-5 py-4"
            >
              <summary className="cursor-pointer list-none font-semibold">
                <h2 className="inline text-base">{item.q}</h2>
              </summary>
              <p className="mt-3 text-sm text-[var(--color-muted)]">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
