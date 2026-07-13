import { AlertTriangle, CheckCircle2, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import type { RiskLevel } from "@/types/vehicle";

const styles: Record<RiskLevel, { label: string; icon: typeof CheckCircle2; className: string }> = {
  green: {
    label: "Низький ризик",
    icon: CheckCircle2,
    className: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300",
  },
  yellow: {
    label: "Середній ризик",
    icon: AlertTriangle,
    className: "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300",
  },
  red: {
    label: "Високий ризик",
    icon: ShieldAlert,
    className: "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300",
  },
};

export function SummaryCard({ riskLevel, riskScore, description }: { riskLevel: RiskLevel; riskScore: number; description: string }) {
  const style = styles[riskLevel];
  const Icon = style.icon;

  return (
    <div className={cn("rounded-3xl border p-6", style.className)}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium">Оцінка ризику покупки</p>
          <h3 className="mt-2 text-2xl font-semibold">{style.label}</h3>
        </div>
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 dark:bg-slate-900/80">
          <Icon className="h-6 w-6" />
        </span>
      </div>
      <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/70 dark:bg-slate-900/70">
        <div className="h-full rounded-full bg-current" style={{ width: `${riskScore}%` }} />
      </div>
      <p className="mt-3 text-sm">Ризиковий бал: {riskScore}/100</p>
      <p className="mt-4 text-sm leading-6">{description}</p>
    </div>
  );
}
