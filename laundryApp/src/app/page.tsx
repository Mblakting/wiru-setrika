import { Kalkulator } from "@/components/calculator/Kalkulator";
import { getOutletData } from "@/lib/supabase/public";
import { isAlwaysOpen } from "@/lib/schedule";
import { Jemuran } from "@/components/tracking/TaliJemuran";

export default async function Page() {
  const data = await getOutletData();
  if (!data) return (
    <main className="mx-auto max-w-[1152px] px-4 py-12 md:px-8">
      <h1 className="font-display text-3xl font-semibold">Tarif gagal dimuat</h1>
      <p className="mt-2 text-ink-2">Sambungan ke data outlet terputus.</p>
      <a href="" className="mt-4 inline-flex min-h-11 items-center rounded-control border border-line-strong px-4">Muat ulang</a>
    </main>
  );
  const { outlet, services } = data;
  return (
    <>
      {outlet.verification_status === "pending" && <p className="bg-sunken px-4 py-2 text-center text-[.8125rem] text-ink-2">Data belum divalidasi pemilik</p>}
      <header className="mx-auto flex max-w-[1152px] flex-wrap items-center justify-between gap-x-6 px-4 py-3 md:px-8 xl:px-0">
        <div>
          <p className="font-semibold">{outlet.brand_name}</p>
          {isAlwaysOpen(outlet.opening_hours) && <p className="flex items-center gap-2 text-[.8125rem] text-muted"><span aria-hidden className="size-2 rounded-full bg-st-siap" />Buka 24 jam</p>}
        </div>
        <nav aria-label="Utama"><a href="#layanan" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">Daftar tarif</a></nav>
      </header>
      <main>
        <Kalkulator outlet={outlet} services={services} />
        <section className="mx-auto max-w-[1152px] px-4 py-12 md:px-8 md:py-16 xl:px-0 xl:py-24">
          <h2 className="mb-6 font-display text-[clamp(1.5rem,1.3rem+.87vw,2rem)] leading-tight font-semibold">Lima tahap cucianmu</h2>
          <Jemuran />
        </section>
      </main>
    </>
  );
}
