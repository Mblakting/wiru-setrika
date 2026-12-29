import { expect, test } from "vitest";
import { durationLabel } from "./format";
import { hoursPerDay, workWeek } from "./schedule";
import { orderMessage, statusUpdateMessage, waLink } from "./wa";

test("durasi ramah pelanggan", () => {
  const perDay = hoursPerDay(workWeek("07:00", "20:00"), false);
  expect([6, 26, 39].map((h) => durationLabel(h, perDay))).toEqual(["± 6 jam", "± 2 hari", "± 3 hari"]);
});

test("ringkasan WA tidak mengarang ongkir", () => {
  const base = { brand: "Wiru Setrika", lines: [{ name: "Setrika Kiloan", qty: 3, unit: "kg", subtotal: 12000 }], method: "antar_jemput" as const, km: 12, total: 12000, done: null };
  expect(orderMessage({ ...base, fee: null })).toContain("belum termasuk ongkir");
  expect(orderMessage({ ...base, fee: 0 })).toContain("Ongkir: gratis");
  expect(waLink("6281553690671", "a & b")).toBe("https://wa.me/6281553690671?text=a%20%26%20b");
});

test("pesan booking menyertakan link lacak dan jarak lokal Indonesia", () => {
  const message = orderMessage({
    brand: "Wiru Setrika", code: "ABCDEFGH",
    lines: [{ name: "Setrika Kiloan", qty: 3, unit: "kg", subtotal: 12000 }],
    method: "antar_jemput", km: 10.1, fee: 100, total: 12100, done: "Sen, 29 Des, 12.00 WIB",
  });
  expect(message).toContain("sekitar 10,1 km");
  expect(message).toMatch(/https?:\/\/[^\s]+\/tracking#ABCDEFGH/);
});

test("pesan WA mitra mengikuti setiap status dan metode", () => {
  const make = (status: Parameters<typeof statusUpdateMessage>[0]["status"], method: "antar_sendiri" | "antar_jemput" = "antar_sendiri") =>
    statusUpdateMessage({ brand: "Wiru Setrika", customerName: "Rani", bookingCode: "ABCDEFGH", status, method });
  expect(make("dipesan")).toContain("menunggu pakaian diantar");
  expect(make("dipesan", "antar_jemput")).toContain("menunggu penjemputan");
  expect(make("diterima")).toContain("masuk antrean setrika");
  expect(make("disetrika")).toContain("sedang kami setrika");
  expect(make("dikemas")).toContain("rapikan dan kemas");
  expect(make("siap")).toContain("siap diambil");
  expect(make("siap", "antar_jemput")).toContain("siap diantar");
  expect(make("selesai")).toContain("Terima kasih sudah mempercayakan setrika");
  expect(make("dibatalkan")).toContain("telah dibatalkan");
  expect(make("siap")).toContain("/tracking#ABCDEFGH");
});
