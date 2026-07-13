import Link from "next/link";
import { ArrowRight, BadgeCheck, CarFront, FileScan, Globe, Shield, Hammer, ShipWheel } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { SearchForm } from "@/components/search-form";

const features = [
  {
    icon: FileScan,
    title: "VIN і lot history",
    text: "Перевірка VIN-коду авто з США, номерів лотів та історії появи на аукціонах.",
  },
  {
    icon: Hammer,
    title: "Copart / IAAI фокус",
    text: "Адаптований UX для salvage, rebuilt, title status, пошкоджень і auction photos.",
  },
  {
    icon: ShipWheel,
    title: "Економіка привозу",
    text: "Оцінка ставок, fees, ремонту, доставки та орієнтовної ціни в Україні.",
  },
  {
    icon: Globe,
    title: "Відкриті джерела",
    text: "Агрегація доступних безкоштовних API, відкритих архівів і публічних даних.",
  },
  {
    icon: Shield,
    title: "Ризик покупки",
    text: "Окремий ризик-скор для імпорту битого авто зі США.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-transparent">
      <SiteHeader />
      <main>
        <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:pt-24">
          <div className="flex flex-col justify-center">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300">
              <BadgeCheck className="h-4 w-4" />
              100% безкоштовний сервіс
            </div>
              <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl dark:text-white">
                Перевірка авто з США та американських аукціонів
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                Отримайте безкоштовний звіт по VIN для авто зі США: історія аукціонів, тип title, пошкодження,
                пробіг, фото, recalls, приблизна вартість ремонту та орієнтовна ціна після привозу в Україну.
              </p>

            <div className="mt-8 max-w-3xl">
              <SearchForm />
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-2"><CarFront className="h-4 w-4 text-blue-600" /> VIN / Lot search</span>
              <span className="inline-flex items-center gap-2"><Shield className="h-4 w-4 text-blue-600" /> Auction risk score</span>
              <Link href="/report/demo-report" className="inline-flex items-center gap-2 font-medium text-blue-600">
                Відкрити демо-звіт <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="rounded-[32px] border border-black/10 bg-white p-6 shadow-[0_30px_80px_rgba(15,23,42,0.1)] dark:border-white/10 dark:bg-slate-900">
            <div className="rounded-[28px] bg-slate-950 p-6 text-white dark:bg-slate-950">
              <p className="text-sm text-slate-300">Приклад звіту по американському аукціону</p>
              <h2 className="mt-3 text-2xl font-semibold">Tesla Model 3 Long Range 2021</h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  ["Аукціон", "Copart"],
                  ["Title", "Salvage"],
                  ["Пробіг", "41 233 mi"],
                  ["Ризик", "Жовтий"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl bg-white/8 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{label}</p>
                    <p className="mt-2 text-base font-medium">{value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                Primary damage: Front End. Airbags: deployed. Run & Drive: yes. Є ризик додаткових витрат на батарею, геометрію та доставку.
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article key={feature.title} className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-slate-900">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-slate-950 dark:text-white">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{feature.text}</p>
                </article>
              );
            })}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
