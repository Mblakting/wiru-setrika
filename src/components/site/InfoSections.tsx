import Link from "next/link";
import { OpenStatus } from "./OpenStatus";
import { waLink } from "@/lib/wa";
import { farRateText } from "@/lib/pricing";
import type { Outlet } from "@/lib/supabase/public";

const wrap = "mx-auto max-w-[1152px] px-4 md:px-8 xl:px-0";
const h2 = "font-display text-[clamp(1.5rem,1.3rem+.87vw,2rem)] leading-tight font-semibold";
const phone = (n: string) => `+${n.slice(0, 2)} ${n.slice(2, 5)}-${n.slice(5, 9)}-${n.slice(9)}`;

export function InfoSections({ outlet }: { outlet: Outlet }) {
  return (
    <>
      <section id="info" className="bg-sunken py-12 md:py-16">
        <div className={`${wrap} grid gap-8 md:grid-cols-3`}>
          {outlet.service_area && (
            <div>
              <h2 className="text-xl font-semibold">Area antar-jemput</h2>
              <p className="mt-2 text-ink-2">{outlet.service_area}. Gratis sampai {outlet.free_radius_km} km, lebih jauh {farRateText(outlet)}.</p>
            </div>
          )}
          <div>
            <h2 className="text-xl font-semibold">Jam dan tempat</h2>
            <div className="mt-2"><OpenStatus opening={outlet.opening_hours} /></div>
            <p className="tabular mt-1 text-ink-2">Disetrika {outlet.work_start.replace(":", ".")}-{outlet.work_end.replace(":", ".")}</p>
            {outlet.address && <p className="mt-1 text-ink-2">{outlet.address}</p>}
          </div>
          {outlet.whatsapp_number && (
            <div>
              <h2 className="text-xl font-semibold">Kontak</h2>
              <a href={waLink(outlet.whatsapp_number, `Halo ${outlet.brand_name}, saya mau bertanya.`)} target="_blank" rel="noopener noreferrer" className="tabular mt-2 inline-flex min-h-11 items-center text-nila underline underline-offset-4">WA {phone(outlet.whatsapp_number)}</a>
            </div>
          )}
        </div>
      </section>
      {outlet.faqs.length > 0 && (
        <section className={`${wrap} py-12 md:py-16`}>
          <h2 className={`${h2} mb-6`}>Sering ditanyakan</h2>
          <div className="max-w-[65ch] border-t border-line">
            {outlet.faqs.map((f) => (
              <details key={f.q} className="border-b border-line">
                <summary className="min-h-11 cursor-pointer py-3 font-medium">{f.q}</summary>
                <p className="pb-4 text-ink-2">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

export function Footer({ outlet }: { outlet: Outlet }) {
  return (
    <footer className="border-t border-line py-8">
      <div className={`${wrap} text-[.8125rem] text-muted`}>
        <p>{outlet.brand_name}{outlet.address ? `, ${outlet.address}` : ""}</p>
        <p className="mt-1 max-w-[65ch]">Nama, nomor WA, dan alamat hanya disimpan bila kamu melakukan booking, dan tidak ditampilkan di halaman pelacakan.</p>
        <Link href="/mitra" prefetch={false} className="inline-flex min-h-11 min-w-11 items-center underline underline-offset-4">Mitra</Link>
      </div>
    </footer>
  );
}
