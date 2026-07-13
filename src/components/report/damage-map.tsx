import type { DamageZone } from "@/types/vehicle";
import { cn } from "@/lib/utils";

const zoneClasses: Record<DamageZone, string> = {
  front: "left-1/2 top-2 h-12 w-28 -translate-x-1/2",
  rear: "bottom-2 left-1/2 h-12 w-28 -translate-x-1/2",
  left: "left-2 top-1/2 h-24 w-12 -translate-y-1/2",
  right: "right-2 top-1/2 h-24 w-12 -translate-y-1/2",
  roof: "left-1/2 top-1/2 h-16 w-32 -translate-x-1/2 -translate-y-1/2",
  engine: "left-1/2 top-8 h-10 w-16 -translate-x-1/2",
  interior: "left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2",
};

export function DamageMap({ zones }: { zones: DamageZone[] }) {
  return (
    <section className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-slate-900">
      <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Карта пошкоджень</h2>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Підсвічені зони на основі доступних записів про ДТП.</p>
      <div className="mt-8 flex justify-center">
        <div className="relative h-72 w-52 rounded-[48px] border-4 border-slate-300 bg-slate-100 dark:border-slate-700 dark:bg-slate-950">
          {zones.length === 0 ? (
            <div className="absolute inset-0 flex items-center justify-center text-center text-sm text-slate-500 dark:text-slate-400">
              Дані про пошкодження відсутні
            </div>
          ) : null}
          {zones.map((zone) => (
            <div
              key={zone}
              className={cn(
                "absolute rounded-2xl border border-red-500/40 bg-red-500/30 shadow-[0_0_24px_rgba(239,68,68,0.28)]",
                zoneClasses[zone],
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
