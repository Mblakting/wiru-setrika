export function LoadError() {
  return (
    <main className="mx-auto max-w-[1152px] px-4 py-12 md:px-8">
      <h1 className="font-display text-3xl font-semibold">Tarif gagal dimuat</h1>
      <p className="mt-2 text-ink-2">Sambungan ke data terputus. Coba lagi sebentar lagi.</p>
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- sengaja muat ulang penuh */}
      <a href="/" className="mt-4 inline-flex min-h-11 items-center rounded-control border border-line-strong px-4">Muat ulang</a>
    </main>
  );
}
