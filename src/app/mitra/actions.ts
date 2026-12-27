"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireStaff, sessionClient } from "@/lib/supabase/server";
import { flow, statusLabel, type Status } from "@/lib/timeline";

export async function signIn(form: FormData) {
  const email = String(form.get("email") ?? "").trim(), password = String(form.get("password") ?? "");
  if (!email || !password) redirect("/mitra/login?error=gagal");
  const db = await sessionClient();
  const { data, error } = await db.auth.signInWithPassword({ email, password });
  if (error) redirect("/mitra/login?error=gagal");
  if (data.user.app_metadata?.role !== "staff") {
    // jangan tinggalkan sesi non-staf di cookie
    await db.auth.signOut({ scope: "local" });
    redirect("/mitra/login?error=bukan-staf");
  }
  redirect("/mitra");
}

export async function signOut() {
  const db = await sessionClient();
  await db.auth.signOut();
  redirect("/mitra/login");
}

export async function setStatus(form: FormData) {
  const db = await requireStaff();
  const id = String(form.get("id")), from = String(form.get("from")), to = String(form.get("to"));
  const filter = String(form.get("filter") ?? "");
  const failed = `/mitra?gagal=1${Object.hasOwn(statusLabel, filter) ? `&status=${filter}` : ""}`;
  const valid = (s: string): s is Status => s === "dibatalkan" || (flow as readonly string[]).includes(s);
  if (!valid(from) || !valid(to)) redirect(failed);
  // eq(status, from): klik ganda atau dua HP tidak melompatkan tahap. Database memeriksa lagi.
  const { data, error } = await db.from("bookings").update({ status: to }).eq("id", id).eq("status", from).select("id");
  revalidatePath("/mitra");
  if (error || !data?.length) redirect(failed);
}
