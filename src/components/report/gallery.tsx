import Image from "next/image";
import type { VehiclePhoto } from "@/types/vehicle";

export function Gallery({ photos }: { photos: VehiclePhoto[] }) {
  return (
    <section className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-slate-900">
      <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Фото автомобіля</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {photos.length > 0 ? (
          photos.map((photo) => (
            <div key={photo.url} className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image src={photo.url} alt={photo.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
          ))
        ) : (
          <p className="text-sm text-slate-500 dark:text-slate-400">Дані відсутні</p>
        )}
      </div>
    </section>
  );
}
