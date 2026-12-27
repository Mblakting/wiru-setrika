import { buildBooking, type BookingOutlet } from "@/lib/booking";
import type { Service } from "@/lib/pricing";
import { allow, rejectForeign } from "@/lib/request";
import { adminClient, bookingEnabled } from "@/lib/supabase/admin";
import { bookingSchema, fieldErrors } from "@/lib/validation";

export async function POST(request: Request) {
  const rejected = rejectForeign(request);
  if (rejected) return rejected;
  if (!bookingEnabled()) return Response.json({ error: "gagal_simpan" }, { status: 503 });

  const parsed = bookingSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "validasi", fields: fieldErrors(parsed.error) }, { status: 400 });
  // honeypot: bot mengisi field tersembunyi
  if (parsed.data.website) return Response.json({ error: "validasi", fields: {} }, { status: 400 });

  try {
    if (!(await allow(request, "booking", 10))) return Response.json({ error: "terlalu_sering" }, { status: 429 });

    const db = adminClient();
    const [outlet, services] = await Promise.all([
      db.from("outlet_settings").select("*").eq("id", 1).single(),
      db.from("services").select("*").eq("is_active", true),
    ]);
    if (outlet.error || services.error) throw outlet.error ?? services.error;

    const built = buildBooking(parsed.data, outlet.data as BookingOutlet, services.data as Service[], new Date());
    if (!built.row) return Response.json({ error: "validasi", fields: { [built.field]: built.error } }, { status: 400 });

    // booking_code dibuat database; ulangi bila bentrok
    for (let attempt = 0; attempt < 3; attempt++) {
      const { data, error } = await db.from("bookings").insert(built.row).select("booking_code").single();
      if (data) {
        const { estimated_total, estimated_done, delivery_fee } = built.row;
        return Response.json({ bookingCode: data.booking_code, estimatedTotal: estimated_total, estimatedDone: estimated_done, deliveryFee: delivery_fee }, { status: 201 });
      }
      if (error?.code !== "23505") throw error;
    }
    throw new Error("kode booking selalu bentrok");
  } catch (e) {
    console.error("booking gagal", (e as { code?: string })?.code ?? (e as Error)?.message);
    return Response.json({ error: "gagal_simpan" }, { status: 503 });
  }
}
