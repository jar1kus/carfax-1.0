import Link from "next/link";
import { Download, Heart, History, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { StatCard } from "@/components/dashboard/stat-card";

const checks = [
  { id: "demo-report", query: "VF1RFB00X68543210", date: "2026-07-12", status: "Partial" },
  { id: "demo-report", query: "KA1234MM", date: "2026-07-11", status: "Completed" },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
        <section className="grid gap-4 md:grid-cols-3">
          <StatCard label="Історія перевірок" value="28" hint="Останні 30 днів" />
          <StatCard label="Збережені автомобілі" value="12" hint="VIN та номерні знаки" />
          <StatCard label="PDF-звіти" value="9" hint="Готові до експорту" />
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-semibold text-slate-950 dark:text-white">Особистий кабінет</h1>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Історія перевірок, збережені автомобілі та швидкий експорт.</p>
              </div>
              <ShieldCheck className="h-8 w-8 text-blue-600" />
            </div>
            <div className="mt-6 space-y-3">
              {checks.map((check, index) => (
                <div key={`${check.query}-${index}`} className="flex flex-col gap-3 rounded-2xl bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between dark:bg-slate-950">
                  <div>
                    <p className="font-medium text-slate-950 dark:text-white">{check.query}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{check.date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/40 dark:text-blue-300">{check.status}</span>
                    <Link href={`/report/${check.id}`} className="text-sm font-medium text-blue-600">Відкрити</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <div className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <Heart className="h-5 w-5 text-blue-600" />
                <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Улюблені VIN</h2>
              </div>
              <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <div className="rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-950">WVWZZZ3CZJE123456</div>
                <div className="rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-950">VF1RFB00X68543210</div>
              </div>
            </div>
            <div className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <Download className="h-5 w-5 text-blue-600" />
                <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Експорт</h2>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href="/api/pdf?reportId=demo-report" className="rounded-2xl bg-slate-950 px-4 py-3 text-sm font-medium text-white dark:bg-white dark:text-slate-950">PDF / TXT demo</a>
                <a href="/api/qr?value=https://example.com/report/demo-report" className="rounded-2xl border border-black/10 px-4 py-3 text-sm font-medium dark:border-white/10">QR API</a>
              </div>
            </div>
            <div className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <History className="h-5 w-5 text-blue-600" />
                <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Авторизація</h2>
              </div>
              <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">Підготовлено інтеграцію для Google, GitHub та Email через NextAuth. Для production потрібні реальні OAuth credentials.</p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
