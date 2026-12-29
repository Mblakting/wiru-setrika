import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { signIn } from "../actions";

export const metadata: Metadata = { title: "Masuk mitra", robots: { index: false } };

const field = "mt-1.5 h-11 w-full rounded-control border border-line-strong bg-surface px-3.5 text-base text-ink transition-colors hover:border-ink-2";

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="mx-auto flex min-h-screen max-w-[1280px] flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <Link
          href="/"
          className="mb-6 inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-surface px-4 text-[13px] font-semibold text-ink-2 shadow-card transition-colors hover:border-nila hover:text-nila"
        >
          <ArrowLeft size={15} strokeWidth={1.75} aria-hidden />
          <span>Kembali ke beranda</span>
        </Link>

        <div className="lurik-top rounded-b-card border border-t-0 border-line bg-surface p-6 shadow-nota sm:p-7">
          <div className="flex items-center gap-2.5 border-b border-dashed border-line-strong/70 pb-4">
            <Image src="/icon.svg" alt="" width={36} height={36} unoptimized className="size-9 rounded-lg" />
            <div>
              <h1 className="font-display text-2xl font-bold leading-tight text-ink">Masuk mitra</h1>
              <p className="text-[12.5px] text-muted">Khusus akun staf Wiru Setrika</p>
            </div>
          </div>

          {error && (
            <p role="alert" className="mt-4 flex items-center gap-2 rounded-xl border border-danger/25 bg-danger-soft px-3.5 py-2.5 text-[13.5px] font-medium text-danger">
              <AlertCircle size={16} strokeWidth={1.75} aria-hidden className="shrink-0" />
              <span>{error === "bukan-staf" ? "Akun ini bukan akun staf." : "Email atau kata sandi salah."}</span>
            </p>
          )}

          <form action={signIn} className="mt-5 grid gap-4">
            <label className="block">
              <span className="text-[14px] font-semibold text-ink">Email</span>
              <input name="email" type="email" required autoComplete="username" className={field} />
            </label>
            <label className="block">
              <span className="text-[14px] font-semibold text-ink">Kata sandi</span>
              <input name="password" type="password" required autoComplete="current-password" className={field} />
            </label>
            <button
              type="submit"
              className="mt-1 min-h-11 rounded-full bg-nila px-5 text-[14px] font-semibold text-surface transition-[background-color,scale] duration-120 ease-out-soft hover:bg-nila-hover active:scale-[.98]"
            >
              Masuk
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
