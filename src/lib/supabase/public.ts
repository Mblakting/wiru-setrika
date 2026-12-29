import type { Service } from "../pricing";
import type { Opening } from "../schedule";
export type Faq = { q: string; a: string };
export type Outlet = { brand_name: string; tagline: string | null; address: string | null; service_area: string | null; maps_url: string | null; faqs: Faq[]; whatsapp_number: string | null; opening_hours: Opening[];
  work_start: string; work_end: string; free_radius_km: number; delivery_rate_per_km: number | null; delivery_rate_per_kg: boolean | null; verification_status: "pending" | "verified" };

async function read<T>(path: string): Promise<{ data: T; at: string | null }> {
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, "");
  const res = await fetch(`${url}/rest/v1/${path}`, { headers: { apikey: key ?? "" }, next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`Supabase ${res.status}`);
  // header date ikut tersimpan di cache, jadi menunjukkan kapan data benar-benar diambil
  return { data: await res.json(), at: res.headers.get("date") };
}
export async function getOutletData() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) return null;
  try {
    const [outlets, services] = await Promise.all([
      read<Outlet[]>("outlet_settings?select=brand_name,tagline,address,service_area,maps_url,faqs,whatsapp_number,opening_hours,work_start,work_end,free_radius_km,delivery_rate_per_km,delivery_rate_per_kg,verification_status&id=eq.1"),
      read<Service[]>("services?select=*&is_active=eq.true&order=sort_order"),
    ]);
    return outlets.data[0] ? { outlet: outlets.data[0], services: services.data, fetchedAt: outlets.at } : null;
  } catch {
    return null;
  }
}
