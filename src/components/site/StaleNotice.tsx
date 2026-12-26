"use client";
import { useEffect, useState } from "react";
import { waktu } from "@/lib/format";

/** Muncul hanya bila halaman memakai cache lama DAN database tidak bisa dijangkau sekarang. */
export function StaleNotice({ fetchedAt }: { fetchedAt: string | null }) {
  const [stale, setStale] = useState(false);
  useEffect(() => {
    const check = async () => {
      if (!fetchedAt || Date.now() - Date.parse(fetchedAt) <= 10 * 60_000) return;
      const ok = await fetch("/api/health", { cache: "no-store" }).then((r) => r.ok, () => false);
      setStale(!ok);
    };
    const id = setTimeout(check);
    return () => clearTimeout(id);
  }, [fetchedAt]);
  if (!stale || !fetchedAt) return null;
  return <p role="status" className="px-4 py-1 text-center text-[.8125rem] text-muted">Menampilkan tarif tersimpan dari {waktu(new Date(fetchedAt))}</p>;
}
