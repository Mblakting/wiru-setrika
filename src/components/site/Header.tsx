import Link from "next/link";
import { OpenStatus } from "./OpenStatus";
import type { Outlet } from "@/lib/supabase/public";

const link = "inline-flex min-h-11 min-w-11 items-center justify-center underline-offset-4 hover:underline";

export function Header({ outlet }: { outlet: Outlet }) {
  return (
    <header className="mx-auto flex max-w-[1152px] flex-wrap items-center justify-between gap-x-6 px-4 py-3 md:px-8 xl:px-0">
      <div>
        <Link href="/" className="inline-flex min-h-11 items-center font-display text-xl font-semibold">{outlet.brand_name}</Link>
        <OpenStatus opening={outlet.opening_hours} />
      </div>
      <nav aria-label="Utama" className="flex gap-4">
        <Link href="/#layanan" className={link}>Tarif</Link>
        <Link href="/tracking" className={link}>Lacak</Link>
      </nav>
    </header>
  );
}
