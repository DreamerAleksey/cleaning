import type { Metadata } from "next";

import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { reviews } from "@/lib/content";
import { pageMetadata, reviewsJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Отзывы клиентов о клининге H2OClean в Минске",
  description:
    "Реальные отзывы клиентов H2OClean о генеральной уборке, уборке после ремонта и уборке коттеджей в Минске.",
  path: "/otzyvy",
});

export default function ReviewsPage() {
  return (
    <>
      <JsonLd data={reviewsJsonLd()} />
      <PageHero
        eyebrow="Отзывы клиентов"
        title="Отзывы о H2OClean"
        description="Что говорят клиенты о нашей работе."
        breadcrumbs={[{ name: "Отзывы", path: "/otzyvy" }]}
      />
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <figure
              key={review.author}
              className="rounded-[1.5rem] bg-[var(--color-card)] p-6 shadow-[0_12px_40px_rgba(0,0,0,0.04)]"
            >
              <blockquote className="text-sm leading-relaxed text-[var(--color-muted)]">
                “{review.text}”
              </blockquote>
              <figcaption className="mt-4 font-semibold">{review.author}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
