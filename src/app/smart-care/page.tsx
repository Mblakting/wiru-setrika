import type { Metadata } from "next";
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
      <main className="mx-auto max-w-2xl px-4 py-8 md:py-16">
        <h1 className="font-display text-[clamp(2rem,1.41rem+2.6vw,3.5rem)] leading-[1.1] font-semibold">Cek sebelum setrika</h1>
        <p className="mt-4 text-ink-2">Aja nganti keliru: jawab tiga pertanyaan sebelum antar.</p>
        <Wizard service={services.find((s) => s.slug === "setrika-kiloan" && s.price !== null) ?? null} work={{ work_start: outlet.work_start, work_end: outlet.work_end }} whatsapp={outlet.whatsapp_number} brand={outlet.brand_name} />
      </main>
      <Footer outlet={outlet} />
    </>
  );
}
