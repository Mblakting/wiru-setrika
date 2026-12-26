"use client";
import { useEffect, useState } from "react";
import { waktu } from "@/lib/format";

/** Muncul bila data yang tampil berasal dari cache lama (lebih dari 10 menit). */
export function StaleNotice({ fetchedAt }: { fetchedAt: string | null }) {
  const [stale, setStale] = useState(false);
  useEffect(() => {
    const check = () => setStale(!!fetchedAt && Date.now() - Date.parse(fetchedAt) > 10 * 60_000);
    const id = setTimeout(check);
    return () => clearTimeout(id);
  }, [fetchedAt]);
  if (!stale || !fetchedAt) return null;
  return <p role="status" className="px-4 py-1 text-center text-[.8125rem] text-muted">Menampilkan tarif tersimpan dari {waktu(new Date(fetchedAt))}</p>;
}
