import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/report/gallery";
import { AuctionHistory } from "@/components/report/auction-history";
import { DamageMap } from "@/components/report/damage-map";
import { FeatureList } from "@/components/report/feature-list";
import { ImportCalculator } from "@/components/report/import-calculator";
import { InfoGrid } from "@/components/report/info-grid";
import { Reviews } from "@/components/report/reviews";
import { SourceList } from "@/components/report/source-list";
import { StatusGrid } from "@/components/report/status-grid";
import { SummaryCard } from "@/components/report/summary-card";
import { TimelineCard } from "@/components/report/timeline-card";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { prisma } from "@/lib/prisma";
import type { VehicleReportData, VehicleSourceResult } from "@/types/vehicle";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const rawReport = id === "demo-report"
    ? await prisma.vehicleReport.findFirst({ orderBy: { createdAt: "desc" } })
    : await prisma.vehicleReport.findUnique({ where: { id } });

  const report = rawReport?.payload as VehicleReportData | undefined;
  const title = report ? `${report.make ?? "Авто"} ${report.model ?? ""} ${report.year ?? ""} — безкоштовний звіт` : "Звіт по автомобілю";

  return {
    title,
    description: report?.description ?? "Безкоштовна перевірка авто зі США, аукціонної історії та пошкоджень по VIN.",
  };
}

export default async function ReportPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const rawReport = id === "demo-report"
    ? await prisma.vehicleReport.findFirst({ orderBy: { createdAt: "desc" } })
    : await prisma.vehicleReport.findUnique({ where: { id } });

  if (!rawReport) {
    notFound();
  }

  const report = rawReport.payload as unknown as VehicleReportData;
  const sources = rawReport.sources as unknown as VehicleSourceResult[];

  return (
    <div className="min-h-screen bg-transparent">
      <SiteHeader />
      <main className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
        <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-[32px] border border-black/10 bg-white p-8 dark:border-white/10 dark:bg-slate-900">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-600">Звіт по автомобілю</p>
            <h1 className="mt-4 text-4xl font-semibold text-slate-950 dark:text-white">
              {report.make ?? "Автомобіль"} {report.model ?? ""} {report.year ?? ""}
            </h1>
            <p className="mt-4 max-w-3xl text-slate-600 dark:text-slate-300">{report.description}</p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-500 dark:text-slate-400">
              <span className="rounded-full bg-slate-100 px-4 py-2 dark:bg-slate-950">VIN: {report.vin ?? "Дані відсутні"}</span>
              <span className="rounded-full bg-slate-100 px-4 py-2 dark:bg-slate-950">Auction: {report.auctionName ?? "Дані відсутні"}</span>
              <span className="rounded-full bg-slate-100 px-4 py-2 dark:bg-slate-950">Lot: {report.lotNumber ?? "Дані відсутні"}</span>
              <span className="rounded-full bg-slate-100 px-4 py-2 dark:bg-slate-950">Title: {report.titleStatus ?? "Дані відсутні"}</span>
              <span className="rounded-full bg-slate-100 px-4 py-2 dark:bg-slate-950">Тип запиту: {report.queryType}</span>
            </div>
          </div>
          <SummaryCard riskLevel={report.riskLevel} riskScore={report.riskScore} description={report.description} />
        </section>

        <StatusGrid report={report} />
        <InfoGrid report={report} />

        <div className="grid gap-6 xl:grid-cols-2">
          <TimelineCard title="Пробіг із різних джерел" items={report.mileage} />
          <TimelineCard title="Дати проходження техоглядів" items={report.inspections} />
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <AuctionHistory entries={report.auctionHistory} />
          <ImportCalculator items={report.importCostBreakdown} estimatedPriceUah={report.estimatedPriceUah} />
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <DamageMap zones={report.damageZones} />
          <Gallery photos={report.photos} />
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <FeatureList title="Заводська комплектація" items={report.factoryOptions} />
          <FeatureList title="Історія сервісного обслуговування" items={report.serviceHistory} />
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <FeatureList title="Відкликання виробника (Recall)" items={report.recalls} />
          <SourceList sources={sources} />
        </div>

        <Reviews reviews={report.ownerReviews} />
      </main>
      <SiteFooter />
    </div>
  );
}
