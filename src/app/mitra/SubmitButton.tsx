"use client";
import { useFormStatus } from "react-dom";

export function SubmitButton({ className, children }: { className: string; children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} aria-busy={pending} className={`${className} disabled:opacity-60`}>{pending ? "Menyimpan" : children}</button>;
}
