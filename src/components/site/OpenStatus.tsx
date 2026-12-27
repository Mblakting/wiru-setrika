"use client";
import { useEffect, useState } from "react";
import { isAlwaysOpen, openLabel, type Opening } from "@/lib/schedule";

export function OpenStatus({ opening }: { opening: Opening[] }) {
  const [label, setLabel] = useState(isAlwaysOpen(opening) ? "Terima order 24 jam" : "");
  useEffect(() => {
    const id = setTimeout(() => setLabel(openLabel(new Date(), opening)));
    return () => clearTimeout(id);
  }, [opening]);
  if (!label) return null;
  return <p className="flex items-center gap-2 text-[.8125rem] text-muted"><span aria-hidden className="size-2 rounded-full bg-st-siap" />{label}</p>;
}
