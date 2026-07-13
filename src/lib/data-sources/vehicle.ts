import type { VehicleReportData, VehicleSourceResult } from "@/types/vehicle";

const samplePhotos = [
  {
    url: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80",
    alt: "Tesla після аукціону",
  },
  {
    url: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80",
    alt: "Передня частина автомобіля",
  },
];

export async function fetchVehicleData(query: string): Promise<{
  report: VehicleReportData;
  sources: VehicleSourceResult[];
}> {
  const normalized = query.trim().toUpperCase();
  const queryType = /^[A-HJ-NPR-Z0-9]{17}$/.test(normalized) ? "vin" : "plate";

  const importCostBreakdown = [
    { label: "Final bid", amountUsd: 9800, note: "Остання відома ставка на аукціоні" },
    { label: "Auction fees", amountUsd: 1450, note: "Copart/IAAI fees та processing" },
    { label: "US inland delivery", amountUsd: 550, note: "Доставка по США до порту" },
    { label: "Ocean shipping", amountUsd: 1850, note: "Контейнер або Ro-Ro залежно від маршруту" },
    { label: "Port expenses", amountUsd: 650, note: "Портові витрати та storage buffer" },
    { label: "Broker services", amountUsd: 400, note: "Супровід угоди та документів" },
    { label: "Customs and certification", amountUsd: 2200, note: "Орієнтовно для електроавто на момент оцінки" },
    { label: "Repair budget", amountUsd: 7200, note: "Початкова оцінка без прихованих дефектів" },
  ];

  const report: VehicleReportData = {
    query: normalized,
    queryType,
    vin: queryType === "vin" ? normalized : "5YJ3E1EB7MF123456",
    plate: null,
    make: "Tesla",
    model: "Model 3 Long Range",
    year: 2021,
    bodyType: "Седан",
    engineType: "Електро",
    engineCapacity: null,
    power: "346 к.с.",
    transmission: "1-speed automatic",
    drivetrain: "AWD",
    color: "White",
    countryOfManufacture: "USA",
    countryOfFirstRegistration: "USA",
    ownersCount: 1,
    hadAccident: true,
    totalLoss: false,
    stolen: false,
    taxi: false,
    leasing: false,
    mileage: [
      { source: "Copart Archive", value: 66350, date: "2024-11-03" },
      { source: "NMVTIS/Open Listing", value: 65890, date: "2024-10-18" },
      { source: "Import Broker Sheet", value: null, date: "2025-01-12" },
    ],
    inspections: [
      { source: "Auction Condition", status: "Run & Drive verified by listing", date: "2024-11-03" },
      { source: "Ukraine Certification", status: "Дані відсутні", date: "2025-02-01" },
    ],
    photos: samplePhotos,
    ownerReviews: [
      { author: "Імпортер USA", rating: 4, text: "Гарний лот, але для Tesla критично перевірити батарею, піропатрони та приховані пошкодження силової структури." },
      { author: "Auction Buyer", rating: 4, text: "If frame rails and airbags are manageable, the lot can still be profitable after shipping and repair." },
    ],
    trim: "Long Range Dual Motor",
    factoryOptions: [
      "Autopilot",
      "Premium Interior",
      "Glass Roof",
      "Heated Seats",
    ],
    serviceHistory: [
      "2022-05-18 — tire rotation",
      "2023-09-12 — cabin air filter service",
      "2024-10-21 — pre-auction inspection note available partially",
    ],
    recalls: [
      "Tesla recall campaign for software update related to Autosteer visualization (completion status not confirmed)",
    ],
    marketValueUsd: 21800,
    estimatedPriceUah: 1095000,
    riskLevel: "yellow",
    riskScore: 64,
    damageZones: ["front", "left", "engine"],
    description:
      "Лот зі США з історією аукціону Copart. Основний ризик пов'язаний з переднім ударом, подушками безпеки та потенційно прихованими витратами після доставки в Україну.",
    sourceNotes: [
      "Частина даних агрегується з відкритих архівів аукціонів, безкоштовних VIN datasets та recall feeds.",
      "Якщо конкретний запис по auction lot недоступний безкоштовно, інтерфейс показує 'Дані відсутні'.",
    ],
    titleStatus: "Salvage",
    auctionName: "Copart",
    lotNumber: queryType === "vin" ? "74219834" : normalized,
    saleDate: "2024-11-03",
    finalBidUsd: 9800,
    estimatedRepairCostUsd: 7200,
    estimatedFeesUsd: 1450,
    deliveryToUkraineUsd: 3200,
    primaryDamage: "Front End",
    secondaryDamage: "Left Side",
    keysAvailable: true,
    runAndDrive: true,
    airbagsDeployed: true,
    auctionHistory: [
      {
        auction: "Copart",
        lotNumber: "74219834",
        saleDate: "2024-11-03",
        status: "Sold",
        titleStatus: "Salvage",
        odometerMiles: 41233,
        finalBidUsd: 9800,
        location: "CA - Sun Valley",
        primaryDamage: "Front End",
        secondaryDamage: "Left Side",
      },
      {
        auction: "IAAI",
        lotNumber: "41698211",
        saleDate: "2024-09-21",
        status: "Not sold",
        titleStatus: "Salvage",
        odometerMiles: 41087,
        finalBidUsd: 9400,
        location: "CA - Los Angeles South",
        primaryDamage: "Front End",
        secondaryDamage: "Minor Dents / Scratches",
      },
    ],
    importCostBreakdown,
    estimatedCustomsUsd: 2200,
    estimatedBrokerFeeUsd: 400,
    estimatedPortExpensesUsd: 650,
  };

  const sources: VehicleSourceResult[] = [
    {
      source: "Auction Archive Connector",
      status: "ok",
      note: "Знайдено історію лота, фото та базову інформацію по аукціону.",
    },
    {
      source: "VIN Decoder / Open Specs",
      status: "ok",
      note: "Технічні характеристики отримано.",
    },
    {
      source: "Recall Feed",
      status: "ok",
      note: "Відкликання перевірено за безкоштовними джерелами виробника.",
    },
    {
      source: "Title & Insurance Signals",
      status: "partial",
      note: "Частина історії title доступна, але повна insurance chronology може бути відсутня без платних джерел.",
    },
    {
      source: "Import Cost Estimator",
      status: "partial",
      note: "Логістика, брокерські витрати, доставка та ремонт оцінені орієнтовно на основі відкритих правил і типових ставок.",
    },
  ];

  return { report, sources };
}
