# H2O Clean

Сайт клининговой компании [h2oclean.by](https://h2oclean.by) на Next.js.

## Стек

- Next.js 16 (App Router, TypeScript)
- Tailwind CSS
- Деплой: VPS на hoster.by

Контент сейчас в `src/lib/content.ts`. Sanity подключён в репозитории, но в рантайме отключён.

## Быстрый старт

```bash
cp .env.local.example .env.local
npm install
npm run dev
```

Сайт: [http://localhost:3000](http://localhost:3000)

## Структура страниц

| URL | Назначение |
|-----|------------|
| `/` | Главная |
| `/uslugi`, `/uslugi/[slug]` | Услуги |
| `/ceny` | Цены |
| `/kontakty` | Контакты + форма заявки |
| `/process`, `/faq`, `/otzyvy`, `/raboty` | О компании и работы |

## Production (hoster.by VPS)

```bash
npm ci
npm run build
npm run start
```

Рекомендуется reverse proxy (Nginx) + PM2/systemd на порт Next.js.
