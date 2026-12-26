"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireStaff, sessionClient } from "@/lib/supabase/server";
import { flow, type Status } from "@/lib/timeline";

export async function signIn(form: FormData) {
  const db = await sessionClient();
  const { error } = await db.auth.signInWithPassword({ email: String(form.get("email")), password: String(form.get("password")) });
  redirect(error ? "/mitra/login?error=gagal" : "/mitra");
}

export async function signOut() {
  const db = await sessionClient();
  await db.auth.signOut();
  redirect("/mitra/login");
}

export async function setStatus(form: FormData) {
  const db = await requireStaff();
  const id = String(form.get("id")), from = String(form.get("from")), to = String(form.get("to"));
  const valid = (s: string): s is Status => s === "dibatalkan" || (flow as readonly string[]).includes(s);
  if (!valid(from) || !valid(to)) redirect("/mitra?gagal=1");
  // eq(status, from): klik ganda atau dua HP tidak melompatkan tahap. Database memeriksa lagi.
  const { data, error } = await db.from("bookings").update({ status: to }).eq("id", id).eq("status", from).select("id");
  revalidatePath("/mitra");
  if (error || !data?.length) redirect("/mitra?gagal=1");
}
