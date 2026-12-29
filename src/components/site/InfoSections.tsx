import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, Clock, MapPin, MessageCircle } from "lucide-react";
import { OpenStatus } from "./OpenStatus";
import { waLink } from "@/lib/wa";
import { farRateText } from "@/lib/pricing";
import type { Outlet } from "@/lib/supabase/public";
import { safeSiteUrl } from "@/lib/site-url";

const wrap = "mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8";
const h2 = "font-display text-[clamp(1.5rem,1.25rem+1vw,2rem)] leading-[1.15] font-bold tracking-tight text-ink";
const phone = (n: string) => `+${n.slice(0, 2)} ${n.slice(2, 5)}-${n.slice(5, 9)}-${n.slice(9)}`;
const iconProps = { size: 18, strokeWidth: 1.75, "aria-hidden": true } as const;

export function InfoSections({ outlet }: { outlet: Outlet }) {
  const mapsHref = safeSiteUrl(outlet.maps_url ?? undefined)?.toString();
  return (
    <>
      <section id="info" className="border-t border-line bg-sunken py-14 md:py-20">
        <div className={wrap}>
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className={h2}>Area, jam, dan kontak</h2>
              <p className="mt-1.5 max-w-[56ch] text-[15px] text-ink-2">
                Informasi operasional langsung untuk pengiriman dan pengambilan pakaianmu.
              </p>
            </div>
            {outlet.whatsapp_number && (
              <a
                href={waLink(outlet.whatsapp_number, `Halo ${outlet.brand_name}, saya mau bertanya.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-line bg-surface px-5 text-[14px] font-semibold text-ink transition-colors hover:border-nila hover:text-nila sm:self-auto"
              >
                <MessageCircle size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Tanya lewat WA</span>
                <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </a>
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-3 md:gap-5">
            {outlet.service_area && (
              <div className="flex flex-col rounded-card border border-line bg-surface p-5 shadow-card md:p-6">
                <span className="grid size-10 place-items-center rounded-xl bg-nila-tint text-nila">
                  <MapPin {...iconProps} />
                </span>
                <h3 className="mt-4 text-[17px] font-bold text-ink">Area antar-jemput</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-2">
                  {outlet.service_area}. Gratis sampai {outlet.free_radius_km} km, lebih jauh {farRateText(outlet)}.
                </p>
              </div>
            )}
            <div className="flex flex-col rounded-card border border-line bg-surface p-5 shadow-card md:p-6">
              <span className="grid size-10 place-items-center rounded-xl bg-nila-tint text-nila">
                <Clock {...iconProps} />
              </span>
              <h3 className="mt-4 text-[17px] font-bold text-ink">Jam dan tempat</h3>
              <div className="mt-2">
                <OpenStatus opening={outlet.opening_hours} />
              </div>
              <p className="tabular mt-1.5 text-[14px] text-ink-2">
                Disetrika {outlet.work_start.replace(":", ".")}–{outlet.work_end.replace(":", ".")} WIB
              </p>
              {outlet.address && <p className="mt-1 text-[14px] text-ink-2">{outlet.address}</p>}
              {mapsHref && (
                <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center text-nila underline underline-offset-4">
                  Buka di Google Maps
                </a>
              )}
            </div>
            {outlet.whatsapp_number && (
              <div className="flex flex-col rounded-card border border-line bg-surface p-5 shadow-card md:p-6">
                <span className="grid size-10 place-items-center rounded-xl bg-nila-tint text-nila">
                  <MessageCircle {...iconProps} />
                </span>
                <h3 className="mt-4 text-[17px] font-bold text-ink">Kontak WhatsApp</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-2">
                  Kirim nota estimasi atau tanyakan bahan khusus sebelum antar.
                </p>
                <a
                  href={waLink(outlet.whatsapp_number, `Halo ${outlet.brand_name}, saya mau bertanya.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular mt-auto inline-flex min-h-11 items-center gap-1.5 pt-3 text-[15px] font-semibold text-nila underline-offset-4 hover:underline"
                >
                  <span>{phone(outlet.whatsapp_number)}</span>
                  <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {outlet.faqs.length > 0 && (
        <section id="faq" className="border-t border-line bg-surface py-14 md:py-20">
          <div className={`${wrap} grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16`}>
            <div>
              <h2 className={h2}>Sering ditanyakan</h2>
              <p className="mt-2 max-w-[38ch] text-[15px] text-ink-2">
                Ringkasan jawaban untuk pertanyaan umum seputar layanan setrika, jam pengerjaan, dan antar-jemput.
              </p>
            </div>
            <div className="border-t border-line">
              {outlet.faqs.map((f) => (
                <details key={f.q} className="group border-b border-line">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[16px] font-semibold text-ink transition-colors hover:text-nila [&::-webkit-details-marker]:hidden">
                    <span>{f.q}</span>
                    <ChevronDown
                      size={18}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="shrink-0 text-muted transition-transform duration-180 ease-out-soft group-open:rotate-180 group-open:text-nila"
                    />
                  </summary>
                  <p className="max-w-[65ch] pb-5 pr-8 text-[15px] leading-relaxed text-ink-2">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export function Footer({ outlet }: { outlet: Outlet }) {
  return (
    <footer className="relative mt-10 bg-surface">
      {/* Garis lipatan bersudut mengikat footer dengan motif nota dan lurik. */}
      <div aria-hidden="true" className="relative -mt-10 h-10 w-full overflow-hidden sm:-mt-12 sm:h-12 md:-mt-14 md:h-14">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block size-full"
        >
          <path
            d="M0,42 L360,28 L720,42 L1080,28 L1440,42 L1440,72 L0,72 Z"
            fill="#E5EDF6"
          />
          <path
            d="M0,40 L360,26 L720,40 L1080,26 L1440,40"
            fill="none"
            stroke="#1F4E86"
            strokeWidth="2.5"
            strokeOpacity="0.65"
          />
          <path
            d="M0,54 L360,42 L720,54 L1080,42 L1440,54 L1440,72 L0,72 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      <div className={`${wrap} grid gap-10 pb-12 pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12`}>
        <div className="sm:col-span-2 lg:col-span-1">
          <Link href="/" className="inline-flex min-h-11 items-center gap-2.5">
            <Image src="/icon.svg" alt="" width={32} height={32} unoptimized className="size-8 rounded-lg" />
            <span className="font-display text-xl font-bold tracking-tight text-ink">{outlet.brand_name}</span>
          </Link>
          <p className="mt-3 max-w-[34ch] text-[13px] leading-relaxed text-ink-2">
            {outlet.tagline ?? "Jasa setrika rumahan dengan estimasi biaya transparan sebelum antar."}
            {outlet.address ? ` Berlokasi di ${outlet.address}.` : ""}
          </p>
        </div>

        <div>
          <h2 className="border-b border-line pb-2 text-[13px] font-bold text-nila">Layanan</h2>
          <ul className="mt-3 grid gap-1 text-[14px] text-ink-2">
            <li><Link href="/#nota" className="inline-flex min-h-11 items-center transition-colors hover:text-nila">Nota estimasi</Link></li>
            <li><Link href="/#layanan" className="inline-flex min-h-11 items-center transition-colors hover:text-nila">Daftar tarif</Link></li>
            <li><Link href="/smart-care" className="inline-flex min-h-11 items-center transition-colors hover:text-nila">Cek sebelum setrika</Link></li>
            <li><Link href="/tracking" className="inline-flex min-h-11 items-center transition-colors hover:text-nila">Lacak pakaian</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="border-b border-line pb-2 text-[13px] font-bold text-nila">Informasi</h2>
          <ul className="mt-3 grid gap-1 text-[14px] text-ink-2">
            <li><Link href="/#info" className="inline-flex min-h-11 items-center transition-colors hover:text-nila">Area dan jam kerja</Link></li>
            {outlet.faqs.length > 0 && (
              <li><Link href="/#faq" className="inline-flex min-h-11 items-center transition-colors hover:text-nila">Sering ditanyakan</Link></li>
            )}
            <li><Link href="/mitra" prefetch={false} className="inline-flex min-h-11 items-center transition-colors hover:text-nila">Panel mitra</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="border-b border-line pb-2 text-[13px] font-bold text-nila">Kontak</h2>
          <div className="mt-3 grid gap-2 text-[14px] text-ink-2">
            <p className="tabular">Disetrika {outlet.work_start.replace(":", ".")}–{outlet.work_end.replace(":", ".")} WIB</p>
            {outlet.service_area && <p>{outlet.service_area}</p>}
            {outlet.whatsapp_number && (
              <a
                href={waLink(outlet.whatsapp_number, `Halo ${outlet.brand_name}, saya mau bertanya.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="tabular mt-1 inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-line px-4 text-[13px] font-semibold text-ink transition-colors hover:border-nila hover:text-nila"
              >
                <MessageCircle size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>{phone(outlet.whatsapp_number)}</span>
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className={`${wrap} flex flex-col gap-3 py-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between`}>
          <p>{outlet.brand_name}{outlet.address ? `, ${outlet.address}` : ""}</p>
          <p className="max-w-[58ch] sm:text-right">
            Nama, nomor WA, dan alamat hanya disimpan saat booking, dan tidak ditampilkan di halaman pelacakan.
          </p>
        </div>
      </div>
    </footer>
  );
}
