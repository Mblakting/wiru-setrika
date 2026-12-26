import { qtyLabel, rupiah } from "./format";
import type { Method } from "./pricing";

export const waLink = (number: string, message: string) => `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

export type Order = {
  brand: string;
  code?: string;
  lines: { name: string; qty: number; unit: string; subtotal: number }[];
  method: Method;
  km: number | null;
  fee: number | null;
  total: number;
  done: string | null;
};

export const feeLabel = (fee: number | null) => (fee === null ? "dikonfirmasi lewat WA" : fee === 0 ? "gratis" : rupiah(fee));

export function orderMessage(o: Order) {
  const delivery = o.method === "antar_sendiri" ? "Antar sendiri" : `Antar-jemput${o.km === null ? "" : `, sekitar ${o.km} km`}`;
  return [
    `Halo ${o.brand}, saya mau setrika:`,
    ...(o.code ? [`Kode booking: ${o.code}`] : []),
    ...o.lines.map((l) => `- ${l.name}: ${qtyLabel(l.qty, l.unit)} = ${rupiah(l.subtotal)}`),
    `Pengambilan: ${delivery}`,
    ...(o.method === "antar_jemput" ? [`Ongkir: ${feeLabel(o.fee)}`] : []),
    `Estimasi total: ${rupiah(o.total)}${o.fee === null ? " (belum termasuk ongkir)" : ""}`,
    `Estimasi selesai: ${o.done ?? "mohon dikonfirmasi"}`,
  ].join("\n");
}
