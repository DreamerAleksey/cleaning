import { company } from "@/lib/content";

export const siteConfig = {
  name: company.name,
  description: company.description,
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://h2oclean.by",
  phone: company.phoneDisplay,
  phoneHref: company.phoneHref,
  hours: company.hours,
  tagline: company.tagline,
  locale: "ru_BY",
  legal: company.legal,
} as const;

export const navLinks = [
  {
    label: "Услуги",
    href: "/uslugi",
    children: [
      { label: "Все услуги", href: "/uslugi" },
      { label: "Цены", href: "/ceny" },
    ],
  },
  { label: "Наши работы", href: "/raboty" },
  { label: "Отзывы", href: "/otzyvy" },
  { label: "Оформить заказ", href: "/kontakty" },
] as const;

export const staticRoutes = [
  "",
  "/uslugi",
  "/ceny",
  "/process",
  "/faq",
  "/otzyvy",
  "/raboty",
  "/kontakty",
] as const;
