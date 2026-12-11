import Link from "next/link";

import { LeafIcon } from "@/components/decor/LeafIcon";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

type Crumb = { name: string; path: string };

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: Crumb[];
};

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-6 pt-6 sm:px-6 lg:px-8">
      {breadcrumbs?.length ? (
        <>
          <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
          <nav aria-label="Хлебные крошки" className="mb-3 px-2">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--color-muted)]">
              {[{ name: "Главная", path: "/" }, ...breadcrumbs].map(
                (crumb, index, all) => {
                  const isLast = index === all.length - 1;
                  return (
                    <li key={crumb.path} className="flex items-center gap-1.5">
                      {isLast ? (
                        <span aria-current="page" className="text-[var(--color-ink)]/70">
                          {crumb.name}
                        </span>
                      ) : (
                        <>
                          <Link
                            href={crumb.path}
                            className="transition hover:text-[var(--color-brand)]"
                          >
                            {crumb.name}
                          </Link>
                          <span aria-hidden>/</span>
                        </>
                      )}
                    </li>
                  );
                },
              )}
            </ol>
          </nav>
        </>
      ) : null}
      <div className="relative overflow-hidden rounded-[2.3rem] bg-[var(--color-surface)] px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <LeafIcon
          flip
          className="pointer-events-none absolute -right-6 -top-4 h-44 w-44 text-[var(--color-brand)]/[0.07] sm:h-60 sm:w-60"
        />
        {eyebrow ? <p className="eyebrow relative">{eyebrow}</p> : null}
        <h1 className="relative mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-5xl sm:leading-[1.08]">
          {title}
        </h1>
        {description ? (
          <p className="relative mt-4 max-w-2xl text-lg leading-relaxed text-[var(--color-muted)]">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
}
