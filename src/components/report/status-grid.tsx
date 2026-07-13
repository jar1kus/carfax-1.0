import type { VehicleReportData } from "@/types/vehicle";

const statusRows = [
  ["Чи був автомобіль у ДТП", "hadAccident"],
  ["Чи був тотал", "totalLoss"],
  ["Чи викрадений", "stolen"],
  ["Чи був у таксі", "taxi"],
  ["Чи був у лізингу", "leasing"],
  ["Ключі доступні", "keysAvailable"],
  ["Run & Drive", "runAndDrive"],
  ["Airbags deployed", "airbagsDeployed"],
] as const;

function renderBoolean(value: boolean | null) {
  if (value === null) return "Дані відсутні";
  return value ? "Так" : "Ні";
}

export function StatusGrid({ report }: { report: VehicleReportData }) {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {statusRows.map(([label, key]) => {
        const value = report[key as keyof VehicleReportData] as boolean | null;
        return (
          <div key={key} className="rounded-3xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-slate-900">
            <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
            <p className="mt-3 text-lg font-semibold text-slate-950 dark:text-white">{renderBoolean(value)}</p>
          </div>
        );
      })}
    </section>
  );
}
