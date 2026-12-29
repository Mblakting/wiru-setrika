"use client";
import { useCallback, useEffect, useState } from "react";
import { AlertCircle, Loader2, MessageCircle, Search, Share2, Shirt, Truck } from "lucide-react";
import { qtyLabel, waktu } from "@/lib/format";
import { waLink } from "@/lib/wa";
import { normalizeTrackingInput, parseTrackCode } from "@/lib/validation";
import { Jemuran, TaliJemuran, type TrackStatus } from "./TaliJemuran";

type Result = {
  status: TrackStatus | "dibatalkan";
  estimatedDone: string;
  method: "antar_sendiri" | "antar_jemput";
  items: { name: string; qty: number; unit: string }[];
  timeline: { status: TrackStatus; at: string }[];
};

export function Tracker({ whatsapp, brand }: { whatsapp: string | null; brand: string }) {
  const [code, setCode] = useState("");
  const [result, setResult] = useState<(Result & { code: string }) | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<"" | "shared" | "copied" | "error" | "cancelled">("");
  const [shareLink, setShareLink] = useState("");

  const look = useCallback(async (raw: string) => {
    const clean = normalizeTrackingInput(raw);
    setError("");
    setResult(null);
    setShareFeedback("");
    setCode(clean);
    if (!parseTrackCode({ code: clean })) return setError("Kode tidak dikenali. Periksa lagi 8 karakternya.");
    setBusy(true);
    try {
      const res = await fetch("/api/track", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ code: clean }),
      });
      if (res.ok) setResult({ ...(await res.json()), code: clean });
      else
        setError(
          res.status === 404
            ? "Kode tidak ditemukan. Periksa lagi 8 karakternya."
            : res.status === 429
              ? "Terlalu banyak percobaan. Coba lagi sekitar 10 menit."
              : "Status belum bisa dimuat. Coba lagi.",
        );
    } catch {
      setError("Status belum bisa dimuat. Periksa koneksi internet.");
    } finally {
      setBusy(false);
    }
  }, []);

  const shareResult = async () => {
    if (!result) return;
    const url = new URL(`/tracking#${encodeURIComponent(result.code)}`, window.location.origin).toString();
    setShareLink(url);
    const shareData = { title: "Status pesanan Wiru Setrika", text: "Lihat status pesanan setrika saya.", url };
    setShareFeedback("");
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        setShareFeedback("shared");
        return;
      } catch (reason) {
        if (reason instanceof DOMException && reason.name === "AbortError") {
          setShareFeedback("cancelled");
          return;
        }
      }
    }
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard tidak tersedia");
      await navigator.clipboard.writeText(url);
      setShareFeedback("copied");
    } catch {
      setShareFeedback("error");
    }
  };

  useEffect(() => {
    // kode dibaca dari bagian setelah # agar tidak terkirim ke server
    const load = () => {
      let start = window.location.hash.slice(1);
      let auto = !!start;
      if (!start) {
        try {
          start = localStorage.getItem("wiru:kode") ?? "";
        } catch {}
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
      <form
        onSubmit={(e) => {
          e.preventDefault();
          look(code);
        }}
        className="max-w-lg"
      >
        <label htmlFor="kode" className="mb-2 block text-[14px] font-semibold text-ink">
          Kode booking
        </label>
        <div className="flex flex-wrap gap-2 sm:flex-nowrap">
          <div className="relative min-w-0 flex-1">
            <Search
              size={17}
              strokeWidth={1.75}
              aria-hidden
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              id="kode"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onPaste={(event) => {
                event.preventDefault();
                setCode(normalizeTrackingInput(event.clipboardData.getData("text")));
              }}
              placeholder="Contoh: ABCD EFGH"
              autoCapitalize="characters"
              autoComplete="off"
              spellCheck={false}
              className="tabular h-12 w-full rounded-full border border-line-strong bg-surface pl-11 pr-4 text-base font-semibold uppercase tracking-[.08em] text-ink transition-colors placeholder:font-normal placeholder:tracking-normal placeholder:text-muted hover:border-ink-2"
            />
          </div>
          <button
            type="submit"
            disabled={busy}
            aria-busy={busy}
            className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-nila px-6 text-[14px] font-semibold text-surface transition-[background-color,scale] duration-120 ease-out-soft hover:bg-nila-hover active:scale-[.98] disabled:opacity-60 sm:w-auto"
          >
            {busy && <Loader2 size={16} strokeWidth={2} aria-hidden className="animate-spin" />}
            <span>{busy ? "Mencari..." : "Lacak"}</span>
          </button>
        </div>
        <p className="mt-2 text-[13px] text-muted">
          Kode ada di ringkasan booking kamu. Tautan <code className="rounded bg-sunken px-1.5 py-0.5 text-[12px]">/tracking#KODE</code> juga bisa langsung dibuka.
        </p>
      </form>

      <div
        role="status"
        aria-live="polite"
        className={error ? "mt-5 flex max-w-lg items-center gap-2.5 rounded-xl border border-danger/25 bg-danger-soft px-4 py-3 text-[14px] font-medium text-danger" : "sr-only"}
      >
        {error ? (
          <>
            <AlertCircle size={18} strokeWidth={1.75} aria-hidden className="shrink-0" />
            <span>{error}</span>
          </>
        ) : busy ? (
          "Sedang mencari status pesanan."
        ) : (
          ""
        )}
      </div>

      <div className="mt-10" aria-live="polite">
        {!result && (
          <div>
            <p className="mb-3 text-[13px] font-semibold text-muted">Alur empat tahap pengerjaan</p>
            <Jemuran />
          </div>
        )}

        {result?.status === "dibatalkan" && (
          <div className="flex max-w-xl items-start gap-3 rounded-card border border-danger/25 bg-danger-soft p-5 text-danger">
            <AlertCircle size={20} strokeWidth={1.75} aria-hidden className="mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold">Pesanan ini dibatalkan</p>
              <p className="mt-1 text-[14px]">Hubungi kami lewat WhatsApp bila informasi ini keliru.</p>
            </div>
          </div>
        )}

        {result && result.status !== "dibatalkan" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[13px] font-medium text-ink shadow-card">
                <Shirt size={14} strokeWidth={1.75} aria-hidden className="text-nila" />
                {result.items.map((i) => `${i.name} ${qtyLabel(i.qty, i.unit)}`).join(", ")}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[13px] font-medium text-ink shadow-card">
                <Truck size={14} strokeWidth={1.75} aria-hidden className="text-nila" />
                {result.method === "antar_jemput" ? "Antar-jemput" : "Antar sendiri"}
              </span>
              <span className="tabular inline-flex items-center rounded-full bg-nila-tint px-3.5 py-1.5 text-[13px] font-semibold text-nila">
                Perkiraan selesai {waktu(new Date(result.estimatedDone))}
              </span>
            </div>
            <TaliJemuran
              method={result.method}
              code={result.code}
              status={result.status}
              times={Object.fromEntries(result.timeline.map((t) => [t.status, t.at]))}
            />
          </div>
        )}

        {result && (
          <div className="mt-4">
            <button type="button" onClick={shareResult} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong bg-surface px-4 text-[13.5px] font-semibold text-ink transition-colors hover:border-ink-2 hover:bg-sunken">
              <Share2 size={16} strokeWidth={1.75} aria-hidden />
              <span>Bagikan hasil tracking</span>
            </button>
            {shareFeedback && (
              <div role="status" aria-live="polite" className={`mt-2 text-[13px] ${shareFeedback === "error" ? "text-danger" : "text-ink-2"}`}>
                <p>{shareFeedback === "shared" ? "Menu berbagi berhasil dibuka." : shareFeedback === "copied" ? "Tautan tracking tersalin." : shareFeedback === "cancelled" ? "Berbagi dibatalkan." : "Tidak dapat membagikan otomatis. Salin tautan ini:"}</p>
                {shareFeedback === "error" && <code className="mt-1 block break-all rounded bg-sunken p-2 text-ink">{shareLink}</code>}
              </div>
            )}
          </div>
        )}
      </div>

      {whatsapp && (
        <a
          href={waLink(
            whatsapp,
            `Halo ${brand}, saya mau tanya status pakaian saya${result ? ` dengan kode ${result.code}` : ""}.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-5 text-[14px] font-semibold text-ink shadow-card transition-colors hover:border-nila hover:text-nila"
        >
          <MessageCircle size={16} strokeWidth={1.75} aria-hidden />
          <span>Tanya lewat WA</span>
        </a>
      )}
    </>
  );
}
