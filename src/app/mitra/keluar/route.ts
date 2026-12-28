import { NextResponse, type NextRequest } from "next/server";
import { sessionClient } from "@/lib/supabase/server";

/** Route Handler dapat menulis cookie saat sesi staf lama/non-staf dikeluarkan. */
export async function GET(request: NextRequest) {
  const db = await sessionClient();
  await db.auth.signOut({ scope: "local" });
  return NextResponse.redirect(new URL("/mitra/login?error=bukan-staf", request.url));
}
