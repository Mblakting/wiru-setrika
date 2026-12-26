import type { Metadata } from "next";
import { signIn } from "../actions";

export const metadata: Metadata = { title: "Masuk mitra", robots: { index: false } };

const field = "mt-1 h-11 w-full rounded-control border border-line-strong bg-surface px-3 text-base";

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="mx-auto max-w-sm px-4 py-12">
      <h1 className="font-display text-3xl font-semibold">Masuk mitra</h1>
      {error && <p role="alert" className="mt-4 text-danger">{error === "bukan-staf" ? "Akun ini bukan akun staf." : "Email atau kata sandi salah."}</p>}
      <form action={signIn} className="mt-6 grid gap-4">
        <label className="block font-medium">Email<input name="email" type="email" required autoComplete="username" className={field} /></label>
        <label className="block font-medium">Kata sandi<input name="password" type="password" required autoComplete="current-password" className={field} /></label>
        <button type="submit" className="min-h-11 rounded-control bg-nila font-medium text-surface hover:bg-nila-hover">Masuk</button>
      </form>
    </main>
  );
}
