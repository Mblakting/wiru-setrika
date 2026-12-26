import Link from "next/link";
import { Kalkulator } from "@/components/calculator/Kalkulator";
import { Header } from "@/components/site/Header";
import { Footer, InfoSections } from "@/components/site/InfoSections";
import { LoadError } from "@/components/site/LoadError";
import { StaleNotice } from "@/components/site/StaleNotice";
import { Jemuran } from "@/components/tracking/TaliJemuran";
import { bookingEnabled } from "@/lib/supabase/admin";
import { getOutletData } from "@/lib/supabase/public";

export default async function Page() {
  const data = await getOutletData();
  if (!data) return <LoadError />;
  const { outlet, services, fetchedAt } = data;
  return (
    <>
      {outlet.verification_status === "pending" && <p className="bg-sunken px-4 py-2 text-center text-[.8125rem] text-ink-2">Data belum divalidasi pemilik</p>}
      <StaleNotice fetchedAt={fetchedAt} />
      <Header outlet={outlet} />
      <main>
        <Kalkulator outlet={outlet} services={services} booking={bookingEnabled()} />
        <section className="mx-auto max-w-[1152px] px-4 pt-12 md:px-8 xl:px-0">
          <h2 className="font-display text-[clamp(1.5rem,1.3rem+.87vw,2rem)] leading-tight font-semibold">Ragu dengan bahannya?</h2>
          <p className="mt-2 max-w-[52ch] text-ink-2">Batik, bahan tipis, atau berpayet perlu perlakuan berbeda. Cek dulu dalam tiga pertanyaan.</p>
          <Link href="/smart-care" className="mt-4 inline-flex min-h-11 items-center rounded-control border border-nila px-5 font-medium text-nila hover:bg-nila-soft">Cek sebelum setrika</Link>
        </section>
        <section className="mx-auto max-w-[1152px] px-4 py-12 md:px-8 md:py-16 xl:px-0">
          <h2 className="mb-8 font-display text-[clamp(1.5rem,1.3rem+.87vw,2rem)] leading-tight font-semibold">Empat tahap pakaianmu</h2>
          <Jemuran />
        </section>
        <InfoSections outlet={outlet} />
      </main>
      <Footer outlet={outlet} />
    </>
  );
}
