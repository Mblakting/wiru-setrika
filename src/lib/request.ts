import "server-only";
import { createHash } from "node:crypto";
import { adminClient } from "./supabase/admin";

/** Hanya JSON dari situs sendiri. */
export function rejectForeign(request: Request): Response | null {
  if (!request.headers.get("content-type")?.startsWith("application/json")) return Response.json({ error: "tipe_konten" }, { status: 415 });
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && URL.parse(origin)?.host !== host) return Response.json({ error: "origin" }, { status: 403 });
  return null;
}

/** true = masih boleh. IP hanya disimpan sebagai hash bergaram. */
export async function allow(request: Request, scope: string, limit: number) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const key = createHash("sha256").update(`${process.env.RATE_LIMIT_SALT ?? "dev"}:${scope}:${ip}`).digest("hex");
  const db = adminClient();
  const { data, error } = await db.rpc("hit_rate_limit", { p_key: key, p_limit: limit, p_window_seconds: 600 });
  if (error) throw error;
  if (Math.random() < 0.02) await db.rpc("prune_rate_limits");
  return data === true;
}
