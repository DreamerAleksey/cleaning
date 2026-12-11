"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { QuoteModal } from "@/components/forms/QuoteModal";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { CloseIcon, MenuIcon, PhoneIcon } from "@/components/ui/icons";
import { company } from "@/lib/content";
import { navLinks, siteConfig } from "@/lib/site";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  const items = navLinks.flatMap<{ label: string; href: string }>((link) =>
    "children" in link && link.children ? [...link.children] : [link],
  );

  const panel =
    open
      ? createPortal(
          <div
            className="fixed inset-0 z-[150] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Меню"
          >
            <button
              type="button"
              aria-label="Закрыть меню"
              className="modal-backdrop absolute inset-0 bg-[#1c1b19]/50 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <div className="mobile-panel absolute inset-x-3 top-3 flex max-h-[calc(100dvh-1.5rem)] flex-col overflow-y-auto rounded-[2rem] bg-[var(--color-card)] p-5 shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold">{siteConfig.name}</span>
                <button
                  type="button"
                  aria-label="Закрыть меню"
                  onClick={() => setOpen(false)}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-surface)]"
                >
                  <CloseIcon className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col" aria-label="Мобильное меню">
                {items.map((item, index) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    style={{ animationDelay: `${60 + index * 40}ms` }}
                    className="mobile-link flex items-center justify-between border-b border-[var(--color-ink)]/8 py-4 text-2xl font-semibold tracking-tight"
                  >
                    {item.label}
                    <span aria-hidden className="text-[var(--color-accent)]">
                      →
                    </span>
                  </Link>
                ))}
              </nav>

              <div className="mt-6 rounded-[1.5rem] bg-[var(--color-brand)] p-5 text-[var(--color-card)]">
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-3 text-lg font-semibold"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                    <PhoneIcon className="h-5 w-5" />
                  </span>
                  {siteConfig.phone}
                </a>
                <p className="mt-3 text-sm text-white/70">{company.hours}</p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <QuoteModal variant="light" />
                  <SocialLinks />
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <button
        type="button"
        aria-label="Открыть меню"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-brand)] text-[var(--color-card)] transition hover:bg-[var(--color-brand-strong)] lg:hidden"
      >
        <MenuIcon className="h-5 w-5" />
      </button>
      {panel}
    </>
  );
}
