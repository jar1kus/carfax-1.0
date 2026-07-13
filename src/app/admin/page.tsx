import { Database, LineChart, Shield, Users } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { StatCard } from "@/components/dashboard/stat-card";

export default function AdminPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
        <section className="grid gap-4 md:grid-cols-4">
          <StatCard label="Користувачі" value="1 248" hint="Активні акаунти" />
          <StatCard label="Перевірки" value="18 392" hint="Усього запитів" />
          <StatCard label="Джерела" value="14" hint="Підключені конектори" />
          <StatCard label="Spam blocked" value="327" hint="Turnstile / reCAPTCHA" />
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          {[
            {
              title: "Статистика",
              icon: LineChart,
              text: "Огляд кількості перевірок, конверсії у повторні запити та активності користувачів.",
            },
            {
              title: "Джерела даних",
              icon: Database,
              text: "Керування відкритими джерелами, пріоритетами fallback і статусом адаптерів.",
            },
            {
              title: "Користувачі",
              icon: Users,
              text: "Ролі, ліміти, активність, керування доступом до API сторонніх сервісів.",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <article key={card.title} className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-slate-900">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-600">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-xl font-semibold text-slate-950 dark:text-white">{card.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{card.text}</p>
              </article>
            );
          })}
        </section>

        <section className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <Shield className="h-5 w-5 text-blue-600" />
            <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Керування джерелами</h2>
          </div>
          <div className="mt-5 overflow-hidden rounded-2xl border border-black/5 dark:border-white/10">
            <table className="min-w-full divide-y divide-black/5 text-sm dark:divide-white/10">
              <thead className="bg-slate-50 dark:bg-slate-950">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-slate-500">Джерело</th>
                  <th className="px-4 py-3 text-left font-medium text-slate-500">Статус</th>
                  <th className="px-4 py-3 text-left font-medium text-slate-500">Тип</th>
                  <th className="px-4 py-3 text-left font-medium text-slate-500">Оновлено</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5 dark:divide-white/10">
                {[
                  ["Open Vehicle Dataset", "Active", "Open API", "2 хв тому"],
                  ["UA Registry Connector", "Partial", "Gov registry", "15 хв тому"],
                  ["Recall Feed", "Active", "Manufacturer feed", "1 год тому"],
                ].map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell) => (
                      <td key={cell} className="px-4 py-3 text-slate-700 dark:text-slate-300">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
