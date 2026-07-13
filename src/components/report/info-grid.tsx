import { formatCurrency, formatValue } from "@/lib/utils";
import type { VehicleReportData } from "@/types/vehicle";

const rows = [
  ["Марка", "make"],
  ["Модель", "model"],
  ["Рік випуску", "year"],
  ["Тип кузова", "bodyType"],
  ["Тип двигуна", "engineType"],
  ["Об'єм двигуна", "engineCapacity"],
  ["Потужність", "power"],
  ["Коробка передач", "transmission"],
  ["Привід", "drivetrain"],
  ["Колір", "color"],
  ["Країна виробництва", "countryOfManufacture"],
  ["Перша реєстрація", "countryOfFirstRegistration"],
  ["Кількість власників", "ownersCount"],
  ["Комплектація", "trim"],
  ["Title status", "titleStatus"],
  ["Аукціон", "auctionName"],
  ["Номер лота", "lotNumber"],
  ["Дата продажу", "saleDate"],
  ["Primary damage", "primaryDamage"],
  ["Secondary damage", "secondaryDamage"],
] as const;

export function InfoGrid({ report }: { report: VehicleReportData }) {
  return (
    <section className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-slate-900">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Технічні дані та аукціонна інформація</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Фокус на авто зі США, auction lots, title history і damage records.</p>
        </div>
        <div className="text-right text-sm text-slate-500 dark:text-slate-400">
          <div>Ринкова вартість в США: {formatCurrency(report.marketValueUsd, "$")}</div>
          <div>Фінальна ставка: {formatCurrency(report.finalBidUsd, "$")}</div>
          <div>Ремонт: {formatCurrency(report.estimatedRepairCostUsd, "$")}</div>
          <div>Fees: {formatCurrency(report.estimatedFeesUsd, "$")}</div>
          <div>Доставка в Україну: {formatCurrency(report.deliveryToUkraineUsd, "$")}</div>
          <div>Орієнтовна ціна в Україні: {formatCurrency(report.estimatedPriceUah)}</div>
        </div>
      </div>
      <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map(([label, key]) => (
          <div key={key} className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
            <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
            <p className="mt-2 text-base font-medium text-slate-950 dark:text-white">
              {formatValue(report[key as keyof VehicleReportData] as string | number | null | undefined)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
