export type RiskLevel = "green" | "yellow" | "red";

export type DamageZone =
  | "front"
  | "rear"
  | "left"
  | "right"
  | "roof"
  | "engine"
  | "interior";

export interface MileageRecord {
  source: string;
  value: number | null;
  date: string;
}

export interface InspectionRecord {
  source: string;
  status: string;
  date: string;
}

export interface OwnerReview {
  author: string;
  rating: number;
  text: string;
}

export interface VehiclePhoto {
  url: string;
  alt: string;
}

export interface AuctionHistoryEntry {
  auction: string;
  lotNumber: string;
  saleDate: string;
  status: string;
  titleStatus: string | null;
  odometerMiles: number | null;
  finalBidUsd: number | null;
  location: string | null;
  primaryDamage: string | null;
  secondaryDamage: string | null;
}

export interface ImportCostBreakdown {
  label: string;
  amountUsd: number;
  note?: string;
}

export interface VehicleReportData {
  query: string;
  queryType: "vin" | "plate";
  vin: string | null;
  plate: string | null;
  make: string | null;
  model: string | null;
  year: number | null;
  bodyType: string | null;
  engineType: string | null;
  engineCapacity: string | null;
  power: string | null;
  transmission: string | null;
  drivetrain: string | null;
  color: string | null;
  countryOfManufacture: string | null;
  countryOfFirstRegistration: string | null;
  ownersCount: number | null;
  hadAccident: boolean | null;
  totalLoss: boolean | null;
  stolen: boolean | null;
  taxi: boolean | null;
  leasing: boolean | null;
  mileage: MileageRecord[];
  inspections: InspectionRecord[];
  photos: VehiclePhoto[];
  ownerReviews: OwnerReview[];
  trim: string | null;
  factoryOptions: string[];
  serviceHistory: string[];
  recalls: string[];
  marketValueUsd: number | null;
  estimatedPriceUah: number | null;
  riskLevel: RiskLevel;
  riskScore: number;
  damageZones: DamageZone[];
  description: string;
  sourceNotes: string[];
  titleStatus: string | null;
  auctionName: string | null;
  lotNumber: string | null;
  saleDate: string | null;
  finalBidUsd: number | null;
  estimatedRepairCostUsd: number | null;
  estimatedFeesUsd: number | null;
  deliveryToUkraineUsd: number | null;
  primaryDamage: string | null;
  secondaryDamage: string | null;
  keysAvailable: boolean | null;
  runAndDrive: boolean | null;
  airbagsDeployed: boolean | null;
  auctionHistory: AuctionHistoryEntry[];
  importCostBreakdown: ImportCostBreakdown[];
  estimatedCustomsUsd: number | null;
  estimatedBrokerFeeUsd: number | null;
  estimatedPortExpensesUsd: number | null;
}

export interface VehicleSourceResult {
  source: string;
  status: "ok" | "partial" | "missing";
  note: string;
}
