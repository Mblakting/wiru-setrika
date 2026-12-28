import { AlertCircle, RotateCw } from "lucide-react";

export function LoadError() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-[1280px] items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="w-full max-w-md rounded-card border border-line bg-surface p-6 text-center shadow-card sm:p-8">
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-danger-soft text-danger">
          <AlertCircle size={24} strokeWidth={1.75} aria-hidden="true" />
        </span>
        <h1 className="mt-4 font-display text-2xl font-bold text-ink">Tarif gagal dimuat</h1>
        <p className="mt-2 text-[15px] text-ink-2">Sambungan ke data terputus. Coba muat ulang beberapa saat lagi.</p>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- sengaja muat ulang penuh */}
        <a
          href="/"
          className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-nila px-6 text-[14px] font-semibold text-surface transition-colors hover:bg-nila-hover"
        >
          <RotateCw size={16} strokeWidth={1.75} aria-hidden="true" />
          <span>Muat ulang</span>
        </a>
      </div>
    </main>
  );
}
