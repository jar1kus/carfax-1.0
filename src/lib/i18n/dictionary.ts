import type { VehicleReportData } from "@/types/vehicle";

const uk = {
  nav: {
    home: "Головна",
    reports: "Звіти",
    dashboard: "Кабінет",
    admin: "Адмін",
    signIn: "Увійти",
  },
  hero: {
    badge: "100% безкоштовний сервіс",
    title: "Безкоштовна перевірка історії автомобіля",
    subtitle:
      "Отримайте інформацію про автомобіль за VIN або номером без прихованих платежів.",
    inputPlaceholder: "Введіть VIN або державний номер",
    cta: "Перевірити",
    secondary: "Переглянути демо-звіт",
  },
  common: {
    noData: "Дані відсутні",
    loading: "Завантаження...",
    reportReady: "Звіт сформовано",
  },
};

const en: typeof uk = {
  nav: {
    home: "Home",
    reports: "Reports",
    dashboard: "Dashboard",
    admin: "Admin",
    signIn: "Sign in",
  },
  hero: {
    badge: "100% free service",
    title: "Free vehicle history check",
    subtitle:
      "Get vehicle information by VIN or plate number with no hidden payments.",
    inputPlaceholder: "Enter VIN or license plate",
    cta: "Check vehicle",
    secondary: "Open demo report",
  },
  common: {
    noData: "No data available",
    loading: "Loading...",
    reportReady: "Report is ready",
  },
};

export const dictionary = { uk, en };

export type Locale = keyof typeof dictionary;

export function getDictionary(locale: Locale = "uk") {
  return dictionary[locale] ?? dictionary.uk;
}

export function getSeoTitle(report?: VehicleReportData) {
  if (!report) return "Безкоштовна перевірка авто по VIN | AutoCheck Free";
  return `${report.make ?? "Авто"} ${report.model ?? ""} ${report.year ?? ""} — звіт по VIN | AutoCheck Free`;
}
