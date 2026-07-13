import type { InspectionRecord, MileageRecord } from "@/types/vehicle";

export function TimelineCard({ title, items }: { title: string; items: Array<InspectionRecord | MileageRecord> }) {
  return (
    <section className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-slate-900">
      <h2 className="text-xl font-semibold text-slate-950 dark:text-white">{title}</h2>
      <div className="mt-6 space-y-4">
        {items.map((item, index) => (
          <div key={`${item.source}-${index}`} className="flex gap-4 rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
            <div className="mt-1 h-2.5 w-2.5 rounded-full bg-blue-600" />
            <div>
              <p className="font-medium text-slate-950 dark:text-white">{item.source}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Дата: {item.date}</p>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                {"value" in item ? `${item.value ? `${item.value.toLocaleString("uk-UA")} км` : "Дані відсутні"}` : item.status}
              </p>
            </div>
          </div>
        ))}
        {items.length === 0 ? <p className="text-sm text-slate-500 dark:text-slate-400">Дані відсутні</p> : null}
      </div>
    </section>
  );
}
