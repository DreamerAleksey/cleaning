import Link from "next/link";

import { LeafIcon } from "@/components/decor/LeafIcon";
import { QuoteModal } from "@/components/forms/QuoteModal";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { ClockIcon, PhoneIcon } from "@/components/ui/icons";
import { company, services } from "@/lib/content";
import { siteConfig } from "@/lib/site";

const companyLinks = [
  { label: "Как мы работаем", href: "/process" },
  { label: "Наши работы", href: "/raboty" },
  { label: "Отзывы", href: "/otzyvy" },
  { label: "Цены", href: "/ceny" },
  { label: "Вопросы и ответы", href: "/faq" },
  { label: "Оформить заказ", href: "/kontakty" },
];

const linkClass =
  "text-sm text-white/70 transition hover:pl-1 hover:text-white";

export function Footer() {
  return (
    <footer className="mt-auto px-3 pb-3 pt-10 sm:px-4">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.3rem] bg-[var(--color-brand-strong)] text-white">
        <LeafIcon
          flip
          className="pointer-events-none absolute -right-10 -top-6 h-56 w-56 text-white/[0.04]"
        />

        <div className="relative grid gap-8 border-b border-white/10 px-6 py-10 sm:px-10 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:px-14 lg:py-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
              {company.discountNote}
            </p>
            <p className="mt-3 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
              {company.tagline}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 lg:justify-end">
            <QuoteModal variant="light" withArrow label="Заказать уборку" />
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold transition hover:bg-white/10"
            >
              <PhoneIcon className="h-4 w-4" />
              {siteConfig.phone}
            </a>
          </div>
        </div>

        <div className="relative grid gap-10 px-6 py-10 sm:grid-cols-2 sm:px-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:px-14">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-card)] text-[0.8rem] font-bold text-[var(--color-brand)]">
                H<sub className="text-[0.6rem]">2</sub>O
              </span>
              <span className="text-xl font-semibold">{siteConfig.name}</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              {company.headline}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
              Услуги
            </p>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/uslugi/${service.slug}`} className={linkClass}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
              Компания
            </p>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
              Контакты
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-2 font-semibold transition hover:text-[var(--color-accent-soft)]"
                >
                  <PhoneIcon className="h-4 w-4 text-[var(--color-accent)]" />
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex gap-2 text-white/70">
                <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                <span>
                  {company.hoursShort}
                  <br />
                  {company.weekend}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="relative px-3 pb-3 sm:px-4 sm:pb-4">
          <div className="flex flex-col items-center justify-between gap-4 rounded-[1.6rem] bg-black/15 px-5 py-4 text-center sm:flex-row sm:text-left lg:px-8">
            <p className="text-xs leading-relaxed text-white/60 sm:text-sm">
              © {new Date().getFullYear()} {siteConfig.name}. Все права защищены.
              <span className="block text-white/45 sm:inline">
                {" "}
                {company.legal.name}, УНП {company.legal.unp}
              </span>
            </p>
            <SocialLinks />
          </div>
        </div>
      </div>
    </footer>
  );
}
