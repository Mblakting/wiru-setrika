"use client";
import { useCallback, useEffect, useState } from "react";
import { qtyLabel, waktu } from "@/lib/format";
import { waLink } from "@/lib/wa";
import { Jemuran, TaliJemuran, type TrackStatus } from "./TaliJemuran";

type Result = { status: TrackStatus | "dibatalkan"; estimatedDone: string; method: "antar_sendiri" | "antar_jemput"; items: { name: string; qty: number; unit: string }[]; timeline: { status: TrackStatus; at: string }[] };

export function Tracker({ whatsapp, brand }: { whatsapp: string | null; brand: string }) {
  const [code, setCode] = useState("");
  const [result, setResult] = useState<(Result & { code: string }) | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const look = useCallback(async (raw: string) => {
    const clean = raw.toUpperCase().replace(/[\s-]/g, "");
    setError("");
    setResult(null);
    if (clean.length !== 8) return setError("Kode terdiri dari 8 karakter.");
    setBusy(true);
    try {
      const res = await fetch("/api/track", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ code: clean }) });
      if (res.ok) setResult({ ...(await res.json()), code: clean });
      else setError(res.status === 404 ? "Kode tidak ditemukan. Periksa lagi 8 karakternya." : res.status === 429 ? "Terlalu banyak percobaan. Coba lagi sekitar 10 menit." : "Status belum bisa dimuat. Coba lagi.");
    } catch {
      setError("Status belum bisa dimuat. Periksa koneksi internet.");
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    // kode dibaca dari bagian setelah # agar tidak terkirim ke server
    const load = () => {
      let start = window.location.hash.slice(1);
      let auto = !!start;
      if (!start) {
        try { start = localStorage.getItem("wiru:kode") ?? ""; } catch {}
        auto = false;
      }
      if (start) setCode(start);
      if (auto) look(start);
    };
    const id = setTimeout(load);
    window.addEventListener("hashchange", load);
    return () => {
      clearTimeout(id);
      window.removeEventListener("hashchange", load);
    };
  }, [look]);

  return (
    <>
      <p role="status" aria-live="polite" className={error ? "mt-3 text-danger" : "sr-only"}>{error || (busy ? "Sedang mencari status pesanan." : "")}</p>
      <form onSubmit={(e) => { e.preventDefault(); look(code); }} className="mt-6 flex max-w-md flex-wrap gap-2">
        <label htmlFor="kode" className="w-full font-medium">Kode booking</label>
        <input id="kode" value={code} onChange={(e) => setCode(e.target.value)} maxLength={11} autoCapitalize="characters" autoComplete="off" spellCheck={false}
          className="tabular h-11 min-w-0 flex-1 rounded-control border border-line-strong bg-surface px-3 text-base uppercase tracking-[.08em]" />
        <button type="submit" disabled={busy} className="min-h-11 rounded-control bg-nila px-5 font-medium text-surface hover:bg-nila-hover disabled:opacity-60">{busy ? "Mencari" : "Lacak"}</button>
      </form>
      <div className="mt-12" aria-live="polite">
        {!result && <Jemuran />}
        {result?.status === "dibatalkan" && <p className="rounded-control bg-danger-soft p-4 text-danger">Pesanan ini dibatalkan. Hubungi kami bila ini keliru.</p>}
        {result && result.status !== "dibatalkan" && (
          <>
            <p className="tabular mb-4 text-ink-2">{result.items.map((i) => `${i.name} ${qtyLabel(i.qty, i.unit)}`).join(", ")}. {result.method === "antar_jemput" ? "Antar-jemput" : "Antar sendiri"}. Perkiraan selesai {waktu(new Date(result.estimatedDone))}</p>
            <TaliJemuran method={result.method} code={result.code} status={result.status} times={Object.fromEntries(result.timeline.map((t) => [t.status, t.at]))} />
          </>
        )}
      </div>
      {whatsapp && <a href={waLink(whatsapp, `Halo ${brand}, saya mau tanya status pakaian saya${result ? ` dengan kode ${result.code}` : ""}.`)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center text-nila underline underline-offset-4">Tanya lewat WA</a>}
    </>
  );
}
