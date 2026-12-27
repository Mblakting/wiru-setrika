import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Wiru Setrika", template: "%s | Wiru Setrika" },
  description: "Jasa setrika kiloan di Ngawen, Klaten. Hitung perkiraan biaya lalu kirim nota lewat WA.",
  openGraph: {
    title: "Wiru Setrika",
    description: "Jasa setrika kiloan di Ngawen, Klaten. Hitung perkiraan biaya sebelum antar.",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
