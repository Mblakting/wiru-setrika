import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/** Client dengan sesi user: tunduk pada RLS. */
export async function sessionClient() {
  const store = await cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        // Server Component tidak boleh menulis cookie; proxy.ts yang menyegarkan sesi
        try { list.forEach(({ name, value, options }) => store.set(name, value, options)); } catch {}
      },
    },
  });
}

/** Wajib dipanggil di setiap halaman dan Server Action /mitra. */
export async function requireStaff() {
  const db = await sessionClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/mitra/login");
  if (user.app_metadata?.role !== "staff") redirect("/mitra/login?error=bukan-staf");
  return db;
}
