import type { Service, Zone } from "../pricing";
import type { Opening } from "../schedule";
export type Outlet = { brand_name: string; tagline: string | null; whatsapp_number: string | null; opening_hours: Opening[];
  delivery_zones: Zone[]; counts_closed_hours: boolean; verification_status: "pending" | "verified" };

async function read<T>(path: string): Promise<T> {
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const res = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/${path}`, { headers: { apikey: key ?? "" }, next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`Supabase ${res.status}`);
  return res.json();
}
export async function getOutletData() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) return null;
  try {
    const [outlets, services] = await Promise.all([
      read<Outlet[]>("outlet_settings?select=*&id=eq.1"),
      read<Service[]>("services?select=*&is_active=eq.true&order=sort_order"),
    ]);
    return outlets[0] ? { outlet: outlets[0], services } : null;
  } catch {
    return null;
  }
}
