import { kmLabel, qtyLabel, rupiah } from "./format";
import type { Method } from "./pricing";
import type { Status } from "./timeline";
import { publicSiteUrl } from "./site-url";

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
  const delivery = o.method === "antar_sendiri" ? "Antar sendiri" : `Antar-jemput${o.km === null ? "" : `, sekitar ${kmLabel(o.km)}`}`;
  const siteUrl = publicSiteUrl();
  const trackingUrl = o.code && siteUrl ? new URL(`/tracking#${encodeURIComponent(o.code)}`, siteUrl).toString() : null;
  return [
    `Halo ${o.brand}, saya mau setrika:`,
    ...(o.code ? [`Kode booking: ${o.code}`] : []),
    ...o.lines.map((l) => `- ${l.name}: ${qtyLabel(l.qty, l.unit)} = ${rupiah(l.subtotal)}`),
    `Pengambilan: ${delivery}`,
    ...(o.method === "antar_jemput" ? [`Ongkir: ${feeLabel(o.fee)}`] : []),
    `Estimasi total: ${rupiah(o.total)}${o.fee === null ? " (belum termasuk ongkir)" : ""}`,
    `Estimasi selesai: ${o.done ?? "mohon dikonfirmasi"}`,
    ...(trackingUrl ? [`Lacak pesanan: ${trackingUrl}`] : []),
  ].join("\n");
}

export function statusUpdateMessage(input: { brand: string; customerName: string; bookingCode: string; status: Status; method: Method }) {
  const detail: Record<Status, string> = {
    dipesan: input.method === "antar_jemput" ? "Pesanan sudah kami terima dan menunggu penjemputan." : "Pesanan sudah kami terima. Kami menunggu pakaian diantar.",
    diterima: "Pakaian sudah kami terima dan masuk antrean setrika.",
    disetrika: "Pakaian sedang kami setrika.",
    dikemas: "Pakaian sedang kami rapikan dan kemas.",
    siap: input.method === "antar_jemput" ? "Pakaian sudah siap diantar." : "Pakaian sudah siap diambil.",
    selesai: `Pesanan sudah selesai. Terima kasih sudah mempercayakan setrika di ${input.brand}.`,
    dibatalkan: "Pesanan ini telah dibatalkan.",
  };
  const siteUrl = publicSiteUrl();
  const trackingUrl = siteUrl ? new URL(`/tracking#${encodeURIComponent(input.bookingCode)}`, siteUrl).toString() : null;
  return [
    `Halo ${input.customerName},`,
    detail[input.status],
    ...(trackingUrl ? [`Pantau tahap pesanan: ${trackingUrl}`] : []),
  ].join("\n");
}
