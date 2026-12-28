import "server-only";
import { createClient } from "@supabase/supabase-js";

export const bookingEnabled = () =>
  !!(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SECRET_KEY) &&
  (process.env.NODE_ENV !== "production" || !!process.env.RATE_LIMIT_SALT);

/** Memakai secret key: melewati RLS. Hanya untuk route server. */
export const adminClient = () =>
  createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!.replace(/\/+$/, ""), process.env.SUPABASE_SECRET_KEY!, { auth: { persistSession: false, autoRefreshToken: false } });
