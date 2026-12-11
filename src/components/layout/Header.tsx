import Link from "next/link";

import { QuoteModal } from "@/components/forms/QuoteModal";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { PhoneIcon } from "@/components/ui/icons";
import { company } from "@/lib/content";
import { navLinks, siteConfig } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-[var(--color-ink)]/8 bg-[var(--color-card)]/85 py-2 pl-2 pr-2 shadow-[0_10px_40px_-20px_rgba(28,27,25,0.35)] backdrop-blur-xl sm:pl-3">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-brand)] text-[0.8rem] font-bold tracking-tight text-[var(--color-card)]">
            H<sub className="text-[0.6rem]">2</sub>O
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-semibold tracking-tight">
              {siteConfig.name}
            </span>
            <span className="hidden text-xs text-[var(--color-muted)] sm:block">
              {company.tagline}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Главное меню">
          {navLinks.map((link) => (
            <div key={link.href} className="group relative">
              <Link
                href={link.href}
                className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-[var(--color-ink)]/75 transition hover:bg-[var(--color-ink)]/5 hover:text-[var(--color-ink)]"
              >
                {link.label}
                {"children" in link && link.children ? (
                  <svg
                    viewBox="0 0 12 12"
                    className="h-3 w-3 transition group-hover:rotate-180"
                    aria-hidden
                  >
                    <path d="M3 4.5 6 7.5l3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                ) : null}
              </Link>
              {"children" in link && link.children ? (
                <div className="invisible absolute left-0 top-full z-50 min-w-48 translate-y-1 pt-3 opacity-0 transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="rounded-2xl border border-[var(--color-ink)]/8 bg-[var(--color-card)] p-2 shadow-[0_20px_50px_-20px_rgba(28,27,25,0.35)]">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-xl px-3 py-2.5 text-sm transition hover:bg-[var(--color-surface)]"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={siteConfig.phoneHref}
            className="group hidden items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-sm font-semibold transition hover:bg-[var(--color-ink)]/5 xl:inline-flex"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-brand-soft)] text-[var(--color-brand)] transition group-hover:bg-[var(--color-brand)] group-hover:text-[var(--color-card)]">
              <PhoneIcon className="h-4 w-4" />
            </span>
            {siteConfig.phone}
          </a>
          <div className="hidden sm:block">
            <QuoteModal />
          </div>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
