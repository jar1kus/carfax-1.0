import { formatCurrency, formatValue } from "@/lib/utils";
import type { AuctionHistoryEntry } from "@/types/vehicle";

export function AuctionHistory({ entries }: { entries: AuctionHistoryEntry[] }) {
  return (
    <section className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Copart / IAAI history</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Повторні появи VIN на аукціонах, зміни статусу та порівняння ставок.
          </p>
        </div>
      </div>
      <div className="mt-6 space-y-4">
        {entries.length > 0 ? (
          entries.map((entry, index) => (
            <article key={`${entry.auction}-${entry.lotNumber}-${index}`} className="rounded-2xl bg-slate-50 p-5 dark:bg-slate-950">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-lg font-semibold text-slate-950 dark:text-white">{entry.auction} · Lot {entry.lotNumber}</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {entry.saleDate} · {entry.status} · {formatValue(entry.location)}
                  </p>
                </div>
                <div className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700 dark:bg-blue-950/40 dark:text-blue-300">
                  {formatCurrency(entry.finalBidUsd, "$")}
                </div>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-2xl bg-white p-4 dark:bg-slate-900">
                  <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Title</p>
                  <p className="mt-2 text-sm font-medium text-slate-950 dark:text-white">{formatValue(entry.titleStatus)}</p>
                </div>
                <div className="rounded-2xl bg-white p-4 dark:bg-slate-900">
                  <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Odometer</p>
                  <p className="mt-2 text-sm font-medium text-slate-950 dark:text-white">
                    {entry.odometerMiles ? `${entry.odometerMiles.toLocaleString("en-US")} mi` : "Дані відсутні"}
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-4 dark:bg-slate-900">
                  <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Primary damage</p>
                  <p className="mt-2 text-sm font-medium text-slate-950 dark:text-white">{formatValue(entry.primaryDamage)}</p>
                </div>
                <div className="rounded-2xl bg-white p-4 dark:bg-slate-900">
                  <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Secondary damage</p>
                  <p className="mt-2 text-sm font-medium text-slate-950 dark:text-white">{formatValue(entry.secondaryDamage)}</p>
                </div>
              </div>
            </article>
          ))
        ) : (
          <p className="text-sm text-slate-500 dark:text-slate-400">Дані по історії лотів відсутні</p>
        )}
      </div>
    </section>
  );
}
