import type { Metadata, Viewport } from "next";
import { publicSiteUrl } from "@/lib/site-url";
import "./globals.css";

const siteUrl = publicSiteUrl();
export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: siteUrl } : {}),
  title: { default: "Wiru Setrika", template: "%s | Wiru Setrika" },
  description: "Jasa setrika saja tanpa cuci di Desa Senden, Ngawen, Klaten. Hitung perkiraan biaya sebelum antar.",
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "Wiru Setrika",
    description: "Jasa setrika saja tanpa cuci di Desa Senden, Ngawen, Klaten. Hitung perkiraan biaya sebelum antar.",
    locale: "id_ID",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Wiru Setrika", description: "Hitung perkiraan biaya setrika sebelum antar di Ngawen, Klaten." },
};

export const viewport: Viewport = { themeColor: "#1F4E86" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
