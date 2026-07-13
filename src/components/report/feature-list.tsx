export function FeatureList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-slate-900">
      <h2 className="text-xl font-semibold text-slate-950 dark:text-white">{title}</h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {items.length > 0 ? (
          items.map((item) => (
            <div key={item} className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700 dark:bg-slate-950 dark:text-slate-300">
              {item}
            </div>
          ))
        ) : (
          <p className="text-sm text-slate-500 dark:text-slate-400">Дані відсутні</p>
        )}
      </div>
    </section>
  );
}
