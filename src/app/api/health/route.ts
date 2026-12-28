import { adminClient } from "@/lib/supabase/admin";
import { safeSiteUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";

/** Cek apakah database bisa dijangkau sekarang (tanpa cache). */
export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, ""), key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const configured = !!safeSiteUrl(url) && !!key && !!process.env.SUPABASE_SECRET_KEY && (process.env.NODE_ENV !== "production" || !!process.env.RATE_LIMIT_SALT);
  const publicOk = configured && (await fetch(`${url}/rest/v1/outlet_settings?select=id&id=eq.1`, { headers: { apikey: key! }, cache: "no-store" }).then((r) => r.ok, () => false));
  let serverOk = false;
  if (configured) {
    try {
      const { data, error } = await adminClient().from("outlet_settings").select("id").eq("id", 1).maybeSingle();
      serverOk = !!data && !error;
    } catch {}
  }
  const ok = publicOk && serverOk;
  return Response.json({ ok }, { status: ok ? 200 : 503 });
}
