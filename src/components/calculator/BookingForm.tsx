"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Copy, Link2, MessageCircle, ScanSearch } from "lucide-react";
import { rupiah, waktu } from "@/lib/format";
import type { Method } from "@/lib/pricing";
import { orderMessage, waLink, type Order } from "@/lib/wa";

export type Draft = { items: { serviceId: string; qty: number }[]; method: Method; distanceKm: number | null; order: Order };
export type BookingValues = { name: string; whatsapp: string; address: string; pickupAt: string; notes: string; consent: boolean };

const field = "mt-1.5 h-11 w-full rounded-control border border-line-strong bg-surface px-3.5 text-base text-ink transition-colors hover:border-ink-2 aria-invalid:border-danger";
const primary = "flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-nila px-5 text-[14px] font-semibold text-surface transition-[background-color,scale] duration-120 ease-out-soft hover:bg-nila-hover active:scale-[.98] disabled:opacity-60";
const secondary = "flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-line-strong bg-surface px-5 text-[14px] font-semibold text-ink transition-[background-color,border-color,scale] duration-120 ease-out-soft hover:border-ink-2 hover:bg-sunken active:scale-[.98] disabled:opacity-60";

export function BookingForm({ draft, whatsapp, values, onValuesChange, onBack }: {
  draft: Draft;
  whatsapp: string | null;
  values: BookingValues;
  onValuesChange: (values: BookingValues) => void;
  onBack: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failure, setFailure] = useState("");
  const [done, setDone] = useState<{ bookingCode: string; estimatedTotal: number; estimatedDone: string; deliveryFee: number | null } | null>(null);
  const [copied, setCopied] = useState<"" | "kode" | "link">("");
  // batas jadwal jemput dalam WIB, sama dengan yang dicek server
  const [range] = useState(() => {
    const wib = (ms: number) => new Date(ms + 7 * 3600_000).toISOString().slice(0, 16);
    return { min: wib(Date.now()), max: wib(Date.now() + 14 * 86400_000) };
  });
  const heading = useRef<HTMLHeadingElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const pickup = draft.method === "antar_jemput";
  useEffect(() => heading.current?.focus(), [done]);
  useEffect(() => {
    if (!Object.keys(errors).length) return;
    const first = form.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
    if (!first) return;
    first.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    first.focus({ preventScroll: true });
  }, [errors]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = (name: string) => String(f.get(name) ?? "");
    setBusy(true);
    setErrors({});
    setFailure("");
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: text("name"), whatsapp: text("whatsapp"), method: draft.method, distanceKm: draft.distanceKm, address: text("address"),
          // input datetime-local selalu dianggap WIB
          pickupAt: pickup && text("pickupAt") ? `${text("pickupAt")}:00+07:00` : null,
          items: draft.items, notes: text("notes"), consent: f.get("consent") === "on", website: text("website"),
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.status === 201) {
        setDone(body);
        try { localStorage.setItem("wiru:kode", body.bookingCode); } catch {}
      } else if (res.status === 400) setErrors(body.fields ?? {});
      else setFailure(res.status === 429 ? "Terlalu banyak percobaan. Coba lagi sekitar 10 menit." : "Booking belum tersimpan.");
    } catch {
      setFailure("Booking belum tersimpan. Periksa koneksi internet.");
    } finally {
      setBusy(false);
    }
  }

  const copy = (what: "kode" | "link", value: string) => navigator.clipboard?.writeText(value).then(() => setCopied(what), () => {});

  if (done) {
    const message = orderMessage({ ...draft.order, code: done.bookingCode, total: done.estimatedTotal, fee: done.deliveryFee, done: waktu(new Date(done.estimatedDone)) });
    return (
      <div className="pt-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-st-siap-bg px-3 py-1 text-[12px] font-semibold text-st-siap">
          <Check size={14} strokeWidth={2.25} aria-hidden />
          Tersimpan
        </span>
        <h3 ref={heading} tabIndex={-1} className="mt-2 font-display text-2xl font-bold text-ink">Booking tersimpan</h3>

        <div className="mt-4 rounded-xl border border-dashed border-line-strong bg-sunken p-4">
          <p className="text-[12px] font-semibold text-muted">Kode booking</p>
          <p className="tabular mt-1 text-[2rem] leading-tight font-bold tracking-[.08em] text-ink" data-testid="kode">
            {done.bookingCode.slice(0, 4)} {done.bookingCode.slice(4)}
          </p>
        </div>

        <p className="tabular mt-3 text-[14px] leading-relaxed text-ink-2">
          Estimasi <strong className="font-semibold text-ink">{rupiah(done.estimatedTotal)}</strong>
          {done.deliveryFee === null ? " belum termasuk ongkir" : ""}, selesai sekitar {waktu(new Date(done.estimatedDone))}
        </p>

        <div className="mt-5 grid gap-2.5">
          {whatsapp && (
            <a href={waLink(whatsapp, message)} target="_blank" rel="noopener noreferrer" className={primary}>
              <MessageCircle size={16} strokeWidth={2} aria-hidden />
              <span>Kirim ke WhatsApp</span>
            </a>
          )}
          <div className="grid grid-cols-2 gap-2">
            <button type="button" className={secondary} onClick={() => copy("kode", done.bookingCode)}>
              {copied === "kode" ? <Check size={15} strokeWidth={2} aria-hidden /> : <Copy size={15} strokeWidth={1.75} aria-hidden />}
              <span>{copied === "kode" ? "Tersalin" : "Salin kode"}</span>
            </button>
            <button type="button" className={secondary} onClick={() => copy("link", `${window.location.origin}/tracking#${done.bookingCode}`)}>
              {copied === "link" ? <Check size={15} strokeWidth={2} aria-hidden /> : <Link2 size={15} strokeWidth={1.75} aria-hidden />}
              <span>{copied === "link" ? "Tersalin" : "Salin link"}</span>
            </button>
          </div>
          <p className="sr-only" aria-live="polite">{copied === "kode" ? "Kode booking tersalin." : copied === "link" ? "Link pelacakan tersalin." : ""}</p>
          <Link href={`/tracking#${done.bookingCode}`} className={secondary}>
            <ScanSearch size={16} strokeWidth={1.75} aria-hidden />
            <span>Lacak pakaian</span>
          </Link>
        </div>
      </div>
    );
  }

  const input = (name: keyof Pick<BookingValues, "name" | "whatsapp" | "address" | "pickupAt" | "notes">, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <label className="block">
      <span className="text-[14px] font-semibold text-ink">{label}</span>
      <input
        name={name}
        value={values[name]}
        onChange={(event) => onValuesChange({ ...values, [name]: event.target.value })}
        className={field}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `err-${name}` : undefined}
        {...props}
      />
      {errors[name] && <span id={`err-${name}`} className="mt-1 block text-[13px] text-danger">{errors[name]}</span>}
    </label>
  );

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-3.5 pt-4">
      <div className="flex items-center justify-between gap-2">
        <h3 ref={heading} tabIndex={-1} className="font-display text-xl font-bold text-ink">Data booking</h3>
        <span className="rounded-full bg-nila-tint px-2.5 py-0.5 text-[12px] font-semibold text-nila">Langkah 2/2</span>
      </div>
      {input("name", "Nama", { autoComplete: "name", maxLength: 60, readOnly: busy })}
      {input("whatsapp", "Nomor WA", { type: "tel", autoComplete: "tel", maxLength: 20, readOnly: busy })}
      {pickup && input("address", "Alamat jemput", { autoComplete: "street-address", maxLength: 200, readOnly: busy })}
      {pickup && input("pickupAt", "Jadwal jemput (WIB)", { type: "datetime-local", ...range, readOnly: busy })}
      {input("notes", "Catatan (boleh kosong)", { maxLength: 300, readOnly: busy })}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] size-px" />
      <label className="flex gap-3 rounded-xl bg-sunken p-3 text-[13px] leading-relaxed text-ink-2">
        <input type="checkbox" name="consent" checked={values.consent} onChange={(event) => onValuesChange({ ...values, consent: event.target.checked })} aria-invalid={Boolean(errors.consent)} className="mt-0.5 size-4 shrink-0 accent-nila" />
        <span>Saya setuju nama, nomor WA, dan alamat dipakai untuk mengurus pesanan ini, dan dihapus 30 hari setelah pesanan selesai atau batal.</span>
      </label>
      {errors.consent && <p className="text-[13px] text-danger">{errors.consent}</p>}
      {(errors.items || errors.distanceKm) && <p role="alert" className="text-[13px] text-danger">{errors.items ?? errors.distanceKm}</p>}
      {failure && (
        <div role="alert" className="rounded-xl border border-danger/25 bg-danger-soft p-3.5 text-[14px] text-danger">
          <p className="font-medium">{failure}</p>
          {whatsapp && (
            <a href={waLink(whatsapp, orderMessage(draft.order))} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-10 items-center font-semibold underline underline-offset-4">
              Kirim lewat WhatsApp saja
            </a>
          )}
        </div>
      )}
      <div className="mt-1 grid gap-2">
        <button type="submit" disabled={busy} aria-busy={busy} className={primary}>
          {busy ? "Menyimpan..." : failure ? "Coba lagi" : "Booking sekarang"}
        </button>
        <button type="button" disabled={busy} onClick={onBack} className={secondary}>
          <ArrowLeft size={16} strokeWidth={1.75} aria-hidden />
          <span>Kembali ke nota</span>
        </button>
      </div>
    </form>
  );
}
