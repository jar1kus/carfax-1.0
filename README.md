# AutoCheck Free

Сучасний full-stack вебсайт для **безкоштовної перевірки авто з США та американських аукціонів**. Основний сценарій використання: перевірка VIN, історії лотів Copart / IAAI, типу title, пошкоджень, фото з аукціону, пробігу та приблизної економіки привозу в Україну.

Проєкт побудований на **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS**, **Prisma** та **PostgreSQL**.

## Що вже реалізовано

- Головна сторінка з фокусом на VIN та lot search для авто зі США.
- Темна тема.
- Адаптивний UI.
- Інтерактивний import cost calculator з live-перерахунком витрат.
- Сторінка звіту з:
  - технічними характеристиками;
  - title status;
  - auction name та lot number;
  - primary / secondary damage;
  - оцінкою ризику;
  - статусами ДТП / тотал / викрадення / taxi / leasing;
  - flags `keys available`, `run & drive`, `airbags deployed`;
  - пробігом з різних джерел;
  - auction / inspection timeline;
  - окремим блоком `Copart / IAAI history` для повторних появ VIN на аукціонах;
  - окремим `Import cost calculator` з розкладом ставки, fees, логістики, брокера, митниці та ремонту;
  - фото;
  - картою пошкоджень;
  - заводською комплектацією;
  - сервісною історією;
  - recalls;
  - оцінкою ставки, fees, ремонту, доставки та ціни в Україні;
  - джерелами даних;
  - відгуками.
- API route для перевірки авто.
- API route для списку звітів.
- QR endpoint.
- PDF/TXT demo export endpoint.
- Prisma schema для користувачів, сесій, звітів і збережених авто.
- Каркас авторизації через Google, GitHub та Email/Credentials.
- Особистий кабінет.
- Адмін-панель.
- SEO basics: metadata, sitemap, robots, metadata per report.
- Підготовка до Git/Vercel hosting: `.env.example`, `.gitignore`, `vercel.json`.

## Важливе обмеження

Для **американських аукціонів** не можна чесно гарантувати повністю безкоштовний доступ до всіх історичних записів по кожному лоту. Частина архівів, insurance events, NMVTIS-derived signals або повні photo sets часто закриті платними провайдерами.

Тому в цьому проєкті реалізовано правильну стратегію:

1. використовуються відкриті або безкоштовні джерела там, де це реально;
2. для недоступних даних інтерфейс показує **"Дані відсутні"**;
3. шар `src/lib/data-sources/vehicle.ts` підготовлений для підключення реальних open-data або freemium-конекторів;
4. логіка звіту вже адаптована під USA import workflow.

## Стек

### Frontend
- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Framer Motion dependency added

### Backend
- Next.js Route Handlers
- NextAuth

### Data
- PostgreSQL
- Prisma ORM

## Структура

```bash
src/
  app/
    api/
      auth/[...nextauth]/route.ts
      pdf/route.ts
      qr/route.ts
      reports/route.ts
      vehicle/check/route.ts
    admin/page.tsx
    dashboard/page.tsx
    report/[id]/page.tsx
    globals.css
    layout.tsx
    page.tsx
    robots.ts
    sitemap.ts
  components/
    dashboard/
    layout/
    providers/
    report/
    search-form.tsx
  lib/
    auth/config.ts
    data-sources/vehicle.ts
    i18n/dictionary.ts
    prisma.ts
    utils.ts
  types/
    vehicle.ts
prisma/
  schema.prisma
  seed.ts
```

## Локальний запуск

### 1. Встановити залежності

```bash
npm install
```

### 2. Створити `.env.local`

Скопіюй `.env.example` у `.env.local` і заповни змінні:

```bash
cp .env.example .env.local
```

Приклад вмісту:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/autocheck_free?schema=public"
NEXTAUTH_SECRET="change-me"
NEXTAUTH_URL="http://localhost:3000"

GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
GITHUB_ID="your-github-id"
GITHUB_SECRET="your-github-secret"
```

### 3. Згенерувати Prisma client

```bash
npm run prisma:generate
```

### 4. Застосувати міграцію

```bash
npx prisma migrate dev --name init
```

### 5. Наповнити демо-даними

```bash
npm run prisma:seed
```

### 6. Запустити dev сервер

```bash
npm run dev
```

## API приклади

### Перевірити авто зі США

`POST /api/vehicle/check`

```json
{
  "query": "5YJ3E1EB7MF123456"
}
```

Або номер лота:

```json
{
  "query": "74219834"
}
```

Відповідь:

```json
{
  "id": "clx..."
}
```

### Отримати список звітів

`GET /api/reports`

### Згенерувати QR

`GET /api/qr?value=https://example.com/report/demo-report`

### Експорт звіту

`GET /api/pdf?reportId=demo-report`

## Git та hosting

### Git-ready стан

У проєкті вже підготовлено:

- `.gitignore`
- `.env.example`
- `vercel.json`

### Ініціалізація Git локально

```bash
git init
git add .
git commit -m "Initial AutoCheck Free app"
```

### Публікація на GitHub

```bash
git remote add origin <YOUR_GITHUB_REPO_URL>
git branch -M main
git push -u origin main
```

### Деплой на Vercel

1. Імпортуй GitHub repository у Vercel.
2. Додай environment variables з `.env.example`.
3. Для production вкажи реальну PostgreSQL базу.
4. Після деплою виконай Prisma migrate у production workflow.

### Альтернатива: хостинг на Node VPS

```bash
npm install
npm run build
npm run start
```

Потрібні:
- Node.js 20+
- PostgreSQL
- reverse proxy через Nginx або Caddy
- production env variables

## Що треба підключити для production

### Реальні джерела для США та аукціонів

Рекомендується інтегрувати:

- відкриті VIN decoding API США;
- безкоштовні або freemium auction archive sources;
- manufacturer recall feeds;
- відкриті datasets по title / salvage / import records, де це юридично дозволено;
- власні конектори для Copart / IAAI archive ingestion, якщо є легальне джерело даних;
- логіку калькуляції доставки, брокерських платежів, ремонту та розмитнення.

Основна точка інтеграції:

- `src/lib/data-sources/vehicle.ts`

### Що ще варто доробити саме під США

- окремий блок `Title timeline`
- історію повторних появ одного VIN на різних лотах
- damage severity scoring
- порівняння `final bid + repair + logistics` проти локального ринку
- VIN-only funnel як основний сценарій, а plate search залишити другорядним
- реальні Copart / IAAI connectors замість demo payload

### Захист від спаму

У каркасі передбачено місце для Cloudflare Turnstile / reCAPTCHA. Рекомендовано додати перевірку токена в `src/app/api/vehicle/check/route.ts`.

### PDF

Поточний endpoint віддає demo export. Для production рекомендовано:

- `@react-pdf/renderer`, або
- headless Chromium / Playwright.

## Навігація по коду

- Головна сторінка: `src/app/page.tsx`
- Перевірка авто API: `src/app/api/vehicle/check/route.ts`
- Сторінка звіту: `src/app/report/[id]/page.tsx`
- Auction history: `src/components/report/auction-history.tsx`
- Import calculator: `src/components/report/import-calculator.tsx`
- Prisma schema: `prisma/schema.prisma`
- Адаптер джерел даних: `src/lib/data-sources/vehicle.ts`
- Auth config: `src/lib/auth/config.ts`

## Примітка

У поточній папці раніше був статичний сайт. Проєкт перебудований у Next.js-структуру. Старі файли (`index.html`, `script.js`, `style.css`) можна видалити після перевірки, якщо вони більше не потрібні.
