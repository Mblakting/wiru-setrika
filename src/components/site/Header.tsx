"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { OpenStatus } from "./OpenStatus";
import type { Outlet } from "@/lib/supabase/public";

const navItems = [
  { href: "/", label: "Beranda", match: (p: string) => p === "/" },
  { href: "/#layanan", label: "Tarif", match: () => false },
  { href: "/tracking", label: "Lacak", match: (p: string) => p.startsWith("/tracking") },
  { href: "/smart-care", label: "Cek bahan", match: (p: string) => p.startsWith("/smart-care") },
] as const;

export function Header({ outlet }: { outlet: Outlet }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface shadow-header">
      <div className="mx-auto flex h-16 max-w-[1280px] items-stretch justify-between md:h-[76px]">
        {/* Adaptasi brand anchor blok kiri + gelombang organik ala IRIS, memakai warna nila Wiru */}
        <div className="relative flex shrink-0 items-stretch">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex min-w-0 items-center gap-2.5 bg-nila pl-4 pr-3 text-surface transition-colors duration-120 ease-out-soft hover:bg-nila-hover sm:pl-6 sm:pr-4 lg:pl-8"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-surface p-0.5 md:size-10">
              <Image src="/icon.svg" alt="" width={36} height={36} unoptimized className="size-full rounded-[10px]" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-display text-lg font-bold tracking-tight sm:text-xl">
                {outlet.brand_name}
              </span>
              <span className="hidden text-[11px] font-medium text-nila-soft sm:block">
                Jasa setrika rumahan
              </span>
            </span>
          </Link>
          <svg
            aria-hidden="true"
            viewBox="0 0 48 80"
            preserveAspectRatio="none"
            className="-ml-px h-full w-7 shrink-0 sm:w-10"
          >
            <path
              d="M0,0 L20,0 C34,18 44,32 34,54 C28,67 22,74 16,80 L0,80 Z"
              fill="#E5EDF6"
            />
            <path
              d="M0,0 L12,0 C24,18 33,34 23,55 C17,67 12,74 7,80 L0,80 Z"
              fill="#1F4E86"
            />
          </svg>
        </div>

        {/* Navigasi desktop */}
        <nav aria-label="Utama" className="hidden items-center gap-1 md:flex lg:gap-2">
          {navItems.map((item) => {
            const active = item.match(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative inline-flex min-h-11 items-center rounded-full px-3.5 text-[14px] font-semibold transition-colors duration-120 ease-out-soft lg:px-4 ${
                  active
                    ? "text-nila"
                    : "text-ink-2 hover:bg-sunken hover:text-ink"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1.5 left-1/2 h-[3px] w-5 -translate-x-1/2 rounded-full bg-nila"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Aksi kanan */}
        <div className="flex items-center gap-2 pr-4 sm:pr-6 lg:pr-8">
          <div className="hidden lg:block">
            <OpenStatus opening={outlet.opening_hours} variant="subtle" />
          </div>
          <Link
            href="/#nota"
            className="hidden min-h-11 items-center gap-2.5 rounded-full bg-nila py-1.5 pl-4 pr-1.5 text-[14px] font-semibold text-surface transition-[background-color,scale] duration-120 ease-out-soft hover:bg-nila-hover active:scale-[.98] md:inline-flex"
          >
            <span>Isi nota</span>
            <span className="grid size-8 place-items-center rounded-full bg-surface/20">
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </span>
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
            onClick={() => setOpen((v) => !v)}
            className="grid size-11 place-items-center rounded-full border border-line bg-surface text-ink transition-colors hover:bg-sunken md:hidden"
          >
            {open ? <X size={20} strokeWidth={1.75} aria-hidden="true" /> : <Menu size={20} strokeWidth={1.75} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {open && (
        <div
          id="mobile-nav"
          className="border-t border-line bg-surface px-4 pb-5 pt-3 md:hidden"
        >
          <div className="mb-3 px-1">
            <OpenStatus opening={outlet.opening_hours} variant="pill" />
          </div>
          <nav aria-label="Utama mobile" className="grid gap-1">
            {navItems.map((item) => {
              const active = item.match(pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-11 items-center justify-between rounded-xl px-3.5 text-[15px] font-semibold transition-colors ${
                    active ? "bg-nila-soft text-nila" : "text-ink hover:bg-sunken"
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" className={active ? "text-nila" : "text-muted"} />
                </Link>
              );
            })}
          </nav>
          <Link
            href="/#nota"
            onClick={() => setOpen(false)}
            className="mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-nila px-5 text-[14px] font-semibold text-surface transition-colors hover:bg-nila-hover"
          >
            <span>Isi nota estimasi</span>
            <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      )}
    </header>
  );
}
