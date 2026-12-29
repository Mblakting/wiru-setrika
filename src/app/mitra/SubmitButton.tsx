"use client";
import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";

export function SubmitButton({ className, children }: { className: string; children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} aria-busy={pending} className={`${className} disabled:opacity-60`}>
      {pending && <Loader2 size={15} strokeWidth={2} aria-hidden className="animate-spin" />}
      <span>{pending ? "Menyimpan..." : children}</span>
    </button>
  );
}
