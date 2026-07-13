"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, Search } from "lucide-react";
import toast from "react-hot-toast";

export function SearchForm() {
  const [query, setQuery] = useState("");
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!query.trim()) {
      toast.error("Введіть VIN або номер лота аукціону");
      return;
    }

    startTransition(async () => {
      const response = await fetch("/api/vehicle/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      if (!response.ok) {
        toast.error("Не вдалося сформувати звіт");
        return;
      }

      const data = (await response.json()) as { id: string };
      router.push(`/report/${data.id}`);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-[28px] border border-black/10 bg-white p-4 shadow-[0_20px_60px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-slate-900 sm:flex-row sm:items-center sm:p-5">
      <div className="flex min-h-14 flex-1 items-center gap-3 rounded-2xl border border-black/10 bg-slate-50 px-4 dark:border-white/10 dark:bg-slate-950">
        <Search className="h-5 w-5 text-blue-600" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Введіть VIN авто з США або номер лота"
          className="h-full w-full bg-transparent text-base outline-none placeholder:text-slate-400 dark:text-white"
        />
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isPending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
        Перевірити
      </button>
    </form>
  );
}
