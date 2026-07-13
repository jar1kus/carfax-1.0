import type { OwnerReview } from "@/types/vehicle";

export function Reviews({ reviews }: { reviews: OwnerReview[] }) {
  return (
    <section className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-slate-900">
      <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Відгуки власників</h2>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {reviews.length > 0 ? (
          reviews.map((review, index) => (
            <article key={`${review.author}-${index}`} className="rounded-2xl bg-slate-50 p-5 dark:bg-slate-950">
              <div className="flex items-center justify-between gap-4">
                <p className="font-medium text-slate-950 dark:text-white">{review.author}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{review.rating}/5</p>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-700 dark:text-slate-300">{review.text}</p>
            </article>
          ))
        ) : (
          <p className="text-sm text-slate-500 dark:text-slate-400">Дані відсутні</p>
        )}
      </div>
    </section>
  );
}
