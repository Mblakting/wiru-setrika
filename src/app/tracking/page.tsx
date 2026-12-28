import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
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
      <main className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 md:py-16 lg:px-8">
        <div className="mb-8 border-b border-line pb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-[12.5px] font-medium text-ink-2">
            <ShieldCheck size={14} strokeWidth={1.75} aria-hidden className="text-nila" />
            Tanpa data pribadi
          </span>
          <h1 className="mt-3 font-display text-[clamp(2rem,1.35rem+2.8vw,3rem)] leading-[1.08] font-bold tracking-tight text-ink">
            Lacak pakaian
          </h1>
          <p className="mt-2.5 max-w-[56ch] text-[15px] leading-relaxed text-ink-2">
            Masukkan kode booking 8 karakter untuk memantau tahap pengerjaan pakaianmu secara langsung.
          </p>
        </div>
        <Tracker whatsapp={outlet.whatsapp_number} brand={outlet.brand_name} />
      </main>
      <Footer outlet={outlet} />
    </>
  );
}
