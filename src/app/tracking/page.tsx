import type { Metadata } from "next";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/InfoSections";
import { LoadError } from "@/components/site/LoadError";
import { Tracker } from "@/components/tracking/Tracker";
import { getOutletData } from "@/lib/supabase/public";

export const metadata: Metadata = { title: "Lacak pakaian" };

export default async function Tracking() {
  const data = await getOutletData();
  if (!data) return <LoadError />;
  const { outlet } = data;
  return (
    <>
      <Header outlet={outlet} />
      <main className="mx-auto max-w-[1152px] px-4 py-8 md:px-8 md:py-16 xl:px-0">
        <h1 className="font-display text-[clamp(2rem,1.41rem+2.6vw,3.5rem)] leading-[1.1] font-semibold">Lacak pakaian</h1>
        <p className="mt-4 max-w-[52ch] text-ink-2">Masukkan kode yang kamu dapat setelah booking.</p>
        <Tracker whatsapp={outlet.whatsapp_number} brand={outlet.brand_name} />
      </main>
      <Footer outlet={outlet} />
    </>
  );
}
