import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Wiru Setrika", template: "%s | Wiru Setrika" },
  description: "Jasa setrika kiloan di Ngawen, Klaten. Hitung perkiraan biaya lalu kirim nota lewat WA.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
