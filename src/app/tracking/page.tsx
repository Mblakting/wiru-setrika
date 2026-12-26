import type { Metadata } from "next";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/InfoSections";
import { LoadError } from "@/components/site/LoadError";
import { Jemuran } from "@/components/tracking/TaliJemuran";
import { getOutletData } from "@/lib/supabase/public";
import { waLink } from "@/lib/wa";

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
        <p className="mt-4 max-w-[52ch] text-ink-2">Pelacakan dengan kode belum aktif. Untuk sekarang, tanyakan status pakaianmu lewat WA.</p>
        {outlet.whatsapp_number && (
          <a href={waLink(outlet.whatsapp_number, `Halo ${outlet.brand_name}, saya mau tanya status pakaian saya.`)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center rounded-control bg-nila px-5 font-medium text-surface hover:bg-nila-hover">Tanya status lewat WA</a>
        )}
        <div className="mt-12"><Jemuran /></div>
      </main>
      <Footer outlet={outlet} />
    </>
  );
}
