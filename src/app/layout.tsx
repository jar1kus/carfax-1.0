import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { AuthSessionProvider } from "@/components/providers/session-provider";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: "AutoCheck Free — безкоштовна перевірка історії авто",
  description:
    "Безкоштовна перевірка автомобіля за VIN або номером через відкриті джерела, державні реєстри та безкоштовні API.",
  keywords: ["VIN", "перевірка авто", "історія авто", "держномер", "безкоштовно"],
  openGraph: {
    title: "AutoCheck Free",
    description: "Безкоштовна перевірка автомобіля за VIN або номером.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uk" suppressHydrationWarning>
      <body className={inter.className}>
        <AuthSessionProvider>
          <ThemeProvider>
            {children}
            <Toaster position="top-right" />
          </ThemeProvider>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
