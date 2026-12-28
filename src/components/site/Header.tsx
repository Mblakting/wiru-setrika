import Link from "next/link";
import Image from "next/image";
import { OpenStatus } from "./OpenStatus";
import type { Outlet } from "@/lib/supabase/public";

const link = "inline-flex min-h-11 min-w-11 items-center justify-center underline-offset-4 hover:underline";

export function Header({ outlet }: { outlet: Outlet }) {
  return (
    <header className="mx-auto flex max-w-[1152px] flex-nowrap items-center justify-between gap-2 px-4 py-3 md:gap-6 md:px-8 xl:px-0">
      <div className="min-w-0">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 font-display text-lg font-semibold sm:text-xl"><Image src="/icon.svg" alt="" width={24} height={24} />{outlet.brand_name}</Link>
        <OpenStatus opening={outlet.opening_hours} />
      </div>
      <nav aria-label="Utama" className="flex shrink-0 gap-1 text-sm sm:gap-2 sm:text-base">
        <Link href="/#layanan" className={link}>Tarif</Link>
        <Link href="/tracking" className={link}>Lacak</Link>
        <Link href="/smart-care" className={link}>Cek bahan</Link>
      </nav>
    </header>
  );
}
