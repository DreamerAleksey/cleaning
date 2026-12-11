import {
  company,
  faqs,
  formatPrice,
  formatPriceFrom,
  processSteps,
  services,
  socials,
} from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

function servicePriceLines(service: (typeof services)[number]) {
  if (service.contractual) return ["- Стоимость: договорная, расчёт по фото/видео или после осмотра"];
  if (service.prices) {
    return Object.entries(service.prices).map(
      ([rooms, price]) => `- ${rooms}-комнатная квартира: ${formatPriceFrom(price)}`,
    );
  }
  if (service.windowPrices) {
    return [
      `- Стандарт / генеральная: ${formatPrice(service.windowPrices.standard)} за створку`,
      `- После ремонта: ${formatPrice(service.windowPrices.afterRepair)} за створку`,
    ];
  }
  return [];
}

export function GET() {
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${company.description}`,
    "",
    `${company.about}`,
    "",
    "## Ключевые факты",
    "",
    `- Город: ${company.city}, Беларусь`,
    `- Телефон: ${company.phoneDisplay}`,
    `- Режим работы: ${company.hours}`,
    `- Мессенджеры и соцсети: ${socials.map((s) => `${s.label} ${s.href}`).join(", ")}`,
    `- Юрлицо: ${company.legal.name}, УНП ${company.legal.unp}`,
    `- Скидка: 5% на первый заказ при заявке через сайт`,
    `- Ответ на заявку: в течение 15 минут в рабочее время`,
    "- Химия и инвентарь: профессиональные, привозим свои",
    "- Оплата: после завершения уборки и проверки результата клиентом",
    "",
    "## Как формируется цена",
    "",
    company.priceDisclaimer,
    "",
    "## Услуги и цены (BYN)",
    "",
    ...services.flatMap((service) => [
      `### [${service.title}](${absoluteUrl(`/uslugi/${service.slug}`)})`,
      "",
      service.description,
      "",
      ...servicePriceLines(service),
      "",
      "Что входит:",
      ...service.includes.map((item) => `- ${item}`),
      "",
    ]),
    "## Как заказать",
    "",
    ...processSteps.map((step, index) => `${index + 1}. ${step.title}: ${step.text}`),
    "",
    "## Частые вопросы",
    "",
    ...faqs.flatMap((item) => [`### ${item.q}`, "", item.a, ""]),
    "## Страницы",
    "",
    `- [Главная и калькулятор стоимости](${absoluteUrl("/")})`,
    `- [Все услуги](${absoluteUrl("/uslugi")})`,
    `- [Цены](${absoluteUrl("/ceny")})`,
    `- [Как мы работаем](${absoluteUrl("/process")})`,
    `- [Примеры работ до и после](${absoluteUrl("/raboty")})`,
    `- [Отзывы](${absoluteUrl("/otzyvy")})`,
    `- [Вопросы и ответы](${absoluteUrl("/faq")})`,
    `- [Контакты и заказ](${absoluteUrl("/kontakty")})`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
