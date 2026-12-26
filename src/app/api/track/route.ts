import { allow, rejectForeign } from "@/lib/request";
import { adminClient, bookingEnabled } from "@/lib/supabase/admin";
import { timeline, type Status } from "@/lib/timeline";

const notFound = () => Response.json({ error: "tidak_ditemukan" }, { status: 404 });

export async function POST(request: Request) {
  const rejected = rejectForeign(request);
  if (rejected) return rejected;
  if (!bookingEnabled()) return Response.json({ error: "gagal" }, { status: 503 });
  try {
    if (!(await allow(request, "track", 60))) return Response.json({ error: "terlalu_sering" }, { status: 429 });
    const body = await request.json().catch(() => null);
    const code = String(body?.code ?? "").toUpperCase().replace(/[\s-]/g, "");
    if (!/^[A-HJKMNP-Z2-9]{8}$/.test(code)) return notFound();

    const db = adminClient();
    // hanya kolom yang boleh dilihat publik: tanpa nama, WA, alamat, catatan
    const { data, error } = await db.from("bookings").select("id,status,estimated_done,delivery_method,items").eq("booking_code", code).maybeSingle();
    if (error) throw error;
    if (!data) return notFound();
    const logs = await db.from("booking_status_logs").select("status,changed_at").eq("booking_id", data.id).order("changed_at");
    if (logs.error) throw logs.error;

    const status = data.status as Status;
    return Response.json({
      status,
      estimatedDone: data.estimated_done,
      method: data.delivery_method,
      items: (data.items as { name: string; qty: number; unit: string }[]).map(({ name, qty, unit }) => ({ name, qty, unit })),
      timeline: timeline(logs.data as { status: Status; changed_at: string }[], status),
    });
  } catch (e) {
    console.error("lacak gagal", (e as { code?: string })?.code ?? (e as Error)?.message);
    return Response.json({ error: "gagal" }, { status: 503 });
  }
}
