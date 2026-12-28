import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/InfoSections";
import { LoadError } from "@/components/site/LoadError";
import { Wizard } from "@/components/smart-care/Wizard";
import { getOutletData } from "@/lib/supabase/public";

export const metadata: Metadata = { title: "Cek sebelum setrika" };

export default async function SmartCare() {
  const data = await getOutletData();
  if (!data) return <LoadError />;
  const { outlet, services } = data;
  return (
    <>
      <Header outlet={outlet} />
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 md:py-16">
        <div className="mb-8 border-b border-line pb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-[12.5px] font-medium text-ink-2">
            <Sparkles size={14} strokeWidth={1.75} aria-hidden className="text-nila" />
            Panduan berbasis aturan
          </span>
          <h1 className="mt-3 font-display text-[clamp(2rem,1.35rem+2.8vw,3rem)] leading-[1.08] font-bold tracking-tight text-ink">
            Cek sebelum setrika
          </h1>
          <p className="mt-2.5 max-w-[56ch] text-[15px] leading-relaxed text-ink-2">
            Aja nganti keliru: jawab tiga pertanyaan singkat untuk tahu apakah pakaian bisa masuk setrika kiloan atau perlu konfirmasi dulu.
          </p>
        </div>
        <Wizard
          service={services.find((s) => s.slug === "setrika-kiloan" && s.price !== null) ?? null}
          work={{ work_start: outlet.work_start, work_end: outlet.work_end }}
          whatsapp={outlet.whatsapp_number}
          brand={outlet.brand_name}
        />
      </main>
      <Footer outlet={outlet} />
    </>
  );
}
