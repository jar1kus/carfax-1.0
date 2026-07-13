"use client";

import { useMemo, useState } from "react";
import { formatCurrency } from "@/lib/utils";
import type { ImportCostBreakdown } from "@/types/vehicle";

const usdToUahRate = 41.5;

export function ImportCalculator({
  items,
  estimatedPriceUah,
}: {
  items: ImportCostBreakdown[];
  estimatedPriceUah: number | null;
}) {
  const [draftItems, setDraftItems] = useState(items);
  const [repairMultiplier, setRepairMultiplier] = useState(1);

  const totalUsd = useMemo(() => {
    return draftItems.reduce((sum, item) => {
      const adjustedAmount = item.label === "Repair budget" ? item.amountUsd * repairMultiplier : item.amountUsd;
      return sum + adjustedAmount;
    }, 0);
  }, [draftItems, repairMultiplier]);

  const calculatedUah = Math.round(totalUsd * usdToUahRate);
  const baselineUah = estimatedPriceUah ?? calculatedUah;

  function updateAmount(index: number, value: string) {
    const numericValue = Number(value);

    setDraftItems((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index
          ? {
              ...item,
              amountUsd: Number.isFinite(numericValue) ? numericValue : 0,
            }
          : item,
      ),
    );
  }

  return (
    <section className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-slate-900">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Калькулятор привозу в Україну</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Можна вручну змінювати витрати і швидко дивитися, чи лот ще має економічний сенс.
          </p>
        </div>
        <div className="rounded-2xl bg-slate-950 px-4 py-3 text-white dark:bg-white dark:text-slate-950">
          <p className="text-xs uppercase tracking-[0.16em] opacity-70">Total estimate</p>
          <p className="mt-1 text-xl font-semibold">{formatCurrency(totalUsd, "$")}</p>
          <p className="text-xs opacity-70">~ {formatCurrency(calculatedUah)}</p>
          <p className="text-xs opacity-70">Baseline report: {formatCurrency(baselineUah)}</p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-medium text-slate-950 dark:text-white">Repair risk modifier</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Швидка поправка на приховані дефекти, геометрію, батарею або airbag system.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              [0.9, "-10%"],
              [1, "Base"],
              [1.15, "+15%"],
              [1.3, "+30%"],
            ].map(([value, label]) => (
              <button
                key={label}
                type="button"
                onClick={() => setRepairMultiplier(Number(value))}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  repairMultiplier === Number(value)
                    ? "bg-blue-600 text-white"
                    : "border border-black/10 bg-white text-slate-700 dark:border-white/10 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {draftItems.map((item, index) => {
          const adjustedAmount = item.label === "Repair budget" ? Math.round(item.amountUsd * repairMultiplier) : item.amountUsd;

          return (
            <div
              key={item.label}
              className="grid gap-3 rounded-2xl bg-slate-50 p-4 sm:grid-cols-[1.2fr_160px_120px] sm:items-center dark:bg-slate-950"
            >
              <div>
                <p className="font-medium text-slate-950 dark:text-white">{item.label}</p>
                {item.note ? <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.note}</p> : null}
              </div>
              <label className="flex items-center gap-2 rounded-2xl border border-black/10 bg-white px-3 py-2 dark:border-white/10 dark:bg-slate-900">
                <span className="text-sm text-slate-500 dark:text-slate-400">$</span>
                <input
                  type="number"
                  min="0"
                  step="50"
                  value={item.amountUsd}
                  onChange={(event) => updateAmount(index, event.target.value)}
                  className="w-full bg-transparent text-sm font-medium text-slate-950 outline-none dark:text-white"
                />
              </label>
              <div className="text-right text-sm font-semibold text-slate-950 dark:text-white">
                {formatCurrency(adjustedAmount, "$")}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
