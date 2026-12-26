import { qtyLabel, rupiah } from "./format";

export const waLink = (number: string, message: string) => `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

export type Order = {
  brand: string;
  lines: { name: string; qty: number; unit: string; subtotal: number }[];
  method: "antar_sendiri" | "antar_jemput";
  zone?: { name: string; fee: number };
  total: number;
  done: string | null;
};

export function orderMessage(o: Order) {
  const delivery = o.method === "antar_sendiri" ? "Antar sendiri" : o.zone ? `Antar-jemput ${o.zone.name} (${rupiah(o.zone.fee)})` : "Antar-jemput, mohon info ongkirnya";
  return [
    `Halo ${o.brand}, saya mau setrika:`,
    ...o.lines.map((l) => `- ${l.name}: ${qtyLabel(l.qty, l.unit)} = ${rupiah(l.subtotal)}`),
    `Pengambilan: ${delivery}`,
    `Estimasi total: ${rupiah(o.total)}${o.method === "antar_jemput" && !o.zone ? " (belum termasuk ongkir)" : ""}`,
    `Estimasi selesai: ${o.done ?? "mohon dikonfirmasi"}`,
    ...(o.method === "antar_jemput" ? ["Alamat jemput: "] : []),
  ].join("\n");
}
