import type { Service, Zone } from "../pricing";
import type { Opening } from "../schedule";
export type Faq = { q: string; a: string };
export type Outlet = { brand_name: string; tagline: string | null; address: string | null; service_area: string | null; faqs: Faq[]; whatsapp_number: string | null; opening_hours: Opening[];
  delivery_zones: Zone[]; counts_closed_hours: boolean; verification_status: "pending" | "verified" };

async function read<T>(path: string): Promise<{ data: T; at: string | null }> {
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const res = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/${path}`, { headers: { apikey: key ?? "" }, next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`Supabase ${res.status}`);
  // header date ikut tersimpan di cache, jadi menunjukkan kapan data benar-benar diambil
  return { data: await res.json(), at: res.headers.get("date") };
}
export async function getOutletData() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) return null;
  try {
    const [outlets, services] = await Promise.all([
      read<Outlet[]>("outlet_settings?select=*&id=eq.1"),
      read<Service[]>("services?select=*&is_active=eq.true&order=sort_order"),
    ]);
    return outlets.data[0] ? { outlet: outlets.data[0], services: services.data, fetchedAt: outlets.at } : null;
  } catch {
    return null;
  }
}
