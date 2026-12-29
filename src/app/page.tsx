import Link from "next/link";
import { ArrowRight, Info, Sparkles } from "lucide-react";
import { Kalkulator } from "@/components/calculator/Kalkulator";
import { Header } from "@/components/site/Header";
import { Footer, InfoSections } from "@/components/site/InfoSections";
import { LoadError } from "@/components/site/LoadError";
import { StaleNotice } from "@/components/site/StaleNotice";
import { Jemuran } from "@/components/tracking/TaliJemuran";
import { bookingEnabled } from "@/lib/supabase/admin";
import { getOutletData } from "@/lib/supabase/public";

const wrap = "mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8";

export default async function Page() {
  const data = await getOutletData();
  if (!data) return <LoadError />;
  const { outlet, services, fetchedAt } = data;
  return (
    <>
      <StaleNotice fetchedAt={fetchedAt} />
      <Header outlet={outlet} />
      <main>
        {outlet.verification_status === "pending" && (
          <aside aria-label="Status validasi data" className="flex items-center justify-center gap-2 border-b border-line bg-sunken px-4 py-2 text-center text-[13px] font-medium text-ink-2">
            <Info size={14} strokeWidth={1.75} aria-hidden className="shrink-0 text-nila" />
            <span>Data belum divalidasi pemilik</span>
          </aside>
        )}
        <Kalkulator outlet={outlet} services={services} booking={bookingEnabled()} />

        {/* Empat tahap pengerjaan — adaptasi showcase rail pakaian */}
        <section className={`${wrap} py-14 md:py-20`}>
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-[clamp(1.5rem,1.25rem+1vw,2rem)] leading-[1.15] font-bold tracking-tight text-ink">
                Empat tahap pakaianmu
              </h2>
              <p className="mt-1.5 max-w-[54ch] text-[15px] text-ink-2">
                Setiap perubahan status dicatat rapi dan dapat dipantau lewat kode booking tanpa login.
              </p>
            </div>
            <Link
              href="/tracking"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 self-start rounded-full border border-line bg-surface px-4 text-[13.5px] font-semibold text-ink transition-colors hover:border-nila hover:text-nila sm:self-auto"
            >
              <span>Lacak pesanan</span>
              <ArrowRight size={15} strokeWidth={1.75} aria-hidden />
            </Link>
          </div>
          <Jemuran />
        </section>

        {/* Smart Care callout */}
        <section className={`${wrap} pb-14 md:pb-20`}>
          <div className="grid gap-8 rounded-stage border border-line bg-surface p-6 shadow-card md:grid-cols-[1.3fr_1fr] md:items-center md:p-10">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-nila-tint px-3 py-1 text-[12px] font-semibold text-nila">
                <Sparkles size={14} strokeWidth={1.75} aria-hidden />
                Panduan bahan
              </span>
              <h2 className="mt-3 font-display text-[clamp(1.5rem,1.25rem+1vw,2rem)] leading-[1.15] font-bold tracking-tight text-ink">
                Ragu dengan bahannya?
              </h2>
              <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-ink-2">
                Batik, bahan tipis, atau pakaian berpayet perlu perlakuan berbeda. Cek dulu dalam tiga pertanyaan singkat berbasis aturan perawatan.
              </p>
              <Link
                href="/smart-care"
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-nila px-5 text-[14px] font-semibold text-surface transition-[background-color,scale] duration-120 ease-out-soft hover:bg-nila-hover active:scale-[.98]"
              >
                <span>Cek sebelum setrika</span>
                <ArrowRight size={16} strokeWidth={2} aria-hidden />
              </Link>
            </div>

            <ol className="grid gap-2.5 border-t border-line pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              {[
                ["1", "Pilih jenis kain", "Katun, batik, sutra, jeans, atau sprei"],
                ["2", "Pilih kondisi", "Biasa, kusut, sablon, atau berpayet"],
                ["3", "Lihat saran", "Bisa kiloan atau tanyakan dulu lewat WA"],
              ].map(([num, title, desc]) => (
                <li key={num} className="flex items-start gap-3 rounded-xl bg-sunken px-4 py-3">
                  <span className="tabular grid size-7 shrink-0 place-items-center rounded-full bg-surface text-[13px] font-bold text-nila shadow-card">
                    {num}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-ink">{title}</p>
                    <p className="text-[12.5px] text-ink-2">{desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <InfoSections outlet={outlet} />
      </main>
      <Footer outlet={outlet} />
    </>
  );
}
