"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { rupiah, waktu } from "@/lib/format";
import type { Method } from "@/lib/pricing";
import { orderMessage, waLink, type Order } from "@/lib/wa";

export type Draft = { items: { serviceId: string; qty: number }[]; method: Method; distanceKm: number | null; order: Order };

const field = "mt-1 h-11 w-full rounded-control border border-line-strong bg-surface px-3 text-base aria-invalid:border-danger";
const primary = "flex min-h-11 w-full items-center justify-center rounded-control bg-nila px-4 font-medium text-surface hover:bg-nila-hover disabled:opacity-60";
const secondary = "flex min-h-11 w-full items-center justify-center rounded-control border border-line-strong px-4 font-medium hover:bg-sunken";

export function BookingForm({ draft, whatsapp, onBack }: { draft: Draft; whatsapp: string | null; onBack: () => void }) {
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
  const pickup = draft.method === "antar_jemput";
  useEffect(() => heading.current?.focus(), [done]);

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
      <div>
        <h3 ref={heading} tabIndex={-1} className="pt-4 text-xl font-semibold">Booking tersimpan</h3>
        <p className="mt-3 text-[.8125rem] text-muted">Kode booking</p>
        <p className="tabular text-[2rem] leading-tight font-semibold tracking-[.08em]" data-testid="kode">{done.bookingCode.slice(0, 4)} {done.bookingCode.slice(4)}</p>
        <p className="tabular mt-3 text-ink-2">Estimasi {rupiah(done.estimatedTotal)}{done.deliveryFee === null ? " belum termasuk ongkir" : ""}, selesai sekitar {waktu(new Date(done.estimatedDone))}</p>
        <div className="mt-4 grid gap-2">
          {whatsapp && <a href={waLink(whatsapp, message)} target="_blank" rel="noopener noreferrer" className={primary}>Kirim ke WhatsApp</a>}
          <button type="button" className={secondary} onClick={() => copy("kode", done.bookingCode)}>{copied === "kode" ? "Kode tersalin" : "Salin kode"}</button>
          <button type="button" className={secondary} onClick={() => copy("link", `${window.location.origin}/tracking#${done.bookingCode}`)}>{copied === "link" ? "Link tersalin" : "Salin link lacak"}</button>
          <p className="sr-only" aria-live="polite">{copied === "kode" ? "Kode booking tersalin." : copied === "link" ? "Link pelacakan tersalin." : ""}</p>
          <Link href={`/tracking#${done.bookingCode}`} className={secondary}>Lacak pakaian</Link>
        </div>
      </div>
    );
  }

  const input = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <label className="block">
      <span className="font-medium">{label}</span>
      <input name={name} className={field} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `err-${name}` : undefined} {...props} />
      {errors[name] && <span id={`err-${name}`} className="mt-1 block text-[.8125rem] text-danger">{errors[name]}</span>}
    </label>
  );

  return (
    <form onSubmit={submit} noValidate className="grid gap-3 pt-4">
      <h3 ref={heading} tabIndex={-1} className="text-xl font-semibold">Data booking</h3>
      {input("name", "Nama", { autoComplete: "name", maxLength: 60, readOnly: busy })}
      {input("whatsapp", "Nomor WA", { type: "tel", autoComplete: "tel", maxLength: 20, readOnly: busy })}
      {pickup && input("address", "Alamat jemput", { autoComplete: "street-address", maxLength: 200, readOnly: busy })}
      {pickup && input("pickupAt", "Jadwal jemput (WIB)", { type: "datetime-local", ...range, readOnly: busy })}
      {input("notes", "Catatan (boleh kosong)", { maxLength: 300, readOnly: busy })}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] size-px" />
      <label className="flex gap-3 text-[.8125rem] text-ink-2">
        <input type="checkbox" name="consent" className="mt-1 size-4 shrink-0 accent-nila" />
        <span>Saya setuju nama, nomor WA, dan alamat dipakai untuk mengurus pesanan ini, dan dihapus 30 hari setelah pesanan selesai atau batal.</span>
      </label>
      {errors.consent && <p className="text-[.8125rem] text-danger">{errors.consent}</p>}
      {(errors.items || errors.distanceKm) && <p role="alert" className="text-[.8125rem] text-danger">{errors.items ?? errors.distanceKm}</p>}
      {failure && (
        <div role="alert" className="rounded-control bg-danger-soft p-3 text-danger">
          <p>{failure}</p>
          {whatsapp && <a href={waLink(whatsapp, orderMessage(draft.order))} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline">Kirim lewat WhatsApp saja</a>}
        </div>
      )}
      <button type="submit" disabled={busy} aria-busy={busy} className={primary}>{busy ? "Menyimpan" : failure ? "Coba lagi" : "Booking sekarang"}</button>
      <button type="button" disabled={busy} onClick={onBack} className={secondary}>Kembali ke nota</button>
    </form>
  );
}
