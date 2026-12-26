export const dynamic = "force-dynamic";

/** Cek apakah database bisa dijangkau sekarang (tanpa cache). */
export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const ok = !!url && !!key && (await fetch(`${url}/rest/v1/outlet_settings?select=id&id=eq.1`, { headers: { apikey: key }, cache: "no-store" }).then((r) => r.ok, () => false));
  return Response.json({ ok }, { status: ok ? 200 : 503 });
}
