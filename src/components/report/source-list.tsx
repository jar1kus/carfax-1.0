import type { VehicleSourceResult } from "@/types/vehicle";

const tone = {
  ok: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300",
  partial: "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300",
  missing: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
};

export function SourceList({ sources }: { sources: VehicleSourceResult[] }) {
  return (
    <section className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-slate-900">
      <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Джерела даних</h2>
      <div className="mt-5 space-y-3">
        {sources.map((source) => (
          <div key={source.source} className="flex flex-col gap-3 rounded-2xl bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between dark:bg-slate-950">
            <div>
              <p className="font-medium text-slate-950 dark:text-white">{source.source}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{source.note}</p>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tone[source.status]}`}>
              {source.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
