import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatValue(value: string | number | null | undefined) {
  if (value === null || value === undefined || value === "") {
    return "Дані відсутні";
  }

  return String(value);
}

export function formatCurrency(value: number | null | undefined, currency = "₴") {
  if (!value) return "Дані відсутні";

  return new Intl.NumberFormat("uk-UA", {
    style: "currency",
    currency: currency === "$" ? "USD" : "UAH",
    maximumFractionDigits: 0,
  }).format(value);
}

export function slugifyReport(query: string) {
  return query.trim().toLowerCase().replace(/[^a-z0-9а-яіїєґ]+/gi, "-");
}
