"use client";
import { useEffect, useState } from "react";
import { isAlwaysOpen, openLabel, type Opening } from "@/lib/schedule";

type Variant = "default" | "pill" | "subtle";

export function OpenStatus({ opening, variant = "default" }: { opening: Opening[]; variant?: Variant }) {
  const [label, setLabel] = useState(isAlwaysOpen(opening) ? "Terima order 24 jam" : "");
  useEffect(() => {
    const id = setTimeout(() => setLabel(openLabel(new Date(), opening)));
    return () => clearTimeout(id);
  }, [opening]);
  if (!label) return null;
  if (variant === "pill") {
    return (
      <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-[13px] font-medium text-ink-2">
        <span aria-hidden className="size-2 shrink-0 rounded-full bg-st-siap" />
        <span>{label}</span>
      </p>
    );
  }
  if (variant === "subtle") {
    return (
      <p className="flex items-center gap-2 whitespace-nowrap pr-2 text-[13px] font-medium text-ink-2">
        <span aria-hidden className="size-2 shrink-0 rounded-full bg-st-siap" />
        <span>{label}</span>
      </p>
    );
  }
  return (
    <p className="flex items-center gap-2 text-[13px] font-medium text-ink-2">
      <span aria-hidden className="size-2 shrink-0 rounded-full bg-st-siap" />
      <span>{label}</span>
    </p>
  );
}
