import { expect, test } from "vitest";
import { billedQty, deliveryFee, estimate, farRateText, type Service } from "./pricing";

const s: Service = { id: "1", slug: "setrika-kiloan", name: "Setrika Kiloan", category: "kiloan", unit: "kg", price: 4000, min_qty: 3, duration_mode: "per_kg", duration_hours: null, duration_hours_per_kg: 3, verification_status: "pending" };
const rules = { free_radius_km: 10, delivery_rate_per_km: 1000, delivery_rate_per_kg: null };
const of = (qty: number) => estimate([{ service: s, qty }]);

test.each([[2, 3, 12000, 9], [3, 3, 12000, 9], [3.5, 3.5, 14000, 11], [3.45, 3.5, 14000, 11], [5, 5, 20000, 15], [10, 10, 40000, 30]])(
  "%s kg", (input, billed, total, hours) => {
    expect(billedQty(s, input)).toBe(billed);
    expect(of(input)).toMatchObject({ total, hours });
  });

test("batas input", () => {
  for (const bad of [0, 0.4, 50.1, NaN]) expect(of(bad).total).toBeNull();
});

test("ongkir: gratis sampai 10 km, sisanya sesuai rumus yang dipilih", () => {
  expect(deliveryFee(rules, "antar_jemput", 10, 5)).toBe(0);
  expect(deliveryFee(rules, "antar_jemput", 12, 5)).toBeNull();
  expect(deliveryFee({ ...rules, delivery_rate_per_kg: false }, "antar_jemput", 20, 5)).toBe(10000);
  expect(deliveryFee({ ...rules, delivery_rate_per_kg: true }, "antar_jemput", 20, 5)).toBe(50000);
  expect(deliveryFee({ ...rules, delivery_rate_per_kg: true }, "antar_jemput", 12, 3.5)).toBe(7000);
  expect(deliveryFee(rules, "antar_sendiri", null, 5)).toBe(0);
  expect(deliveryFee(rules, "antar_jemput", 51, 5)).toBeNull();
});

test("rumus per km: 12 km = Rp2.000", () => {
  expect(deliveryFee({ ...rules, delivery_rate_per_kg: false }, "antar_jemput", 12, 5)).toBe(2000);
  expect(farRateText({ ...rules, delivery_rate_per_kg: false })).toBe("tambah Rp1.000 per km");
  expect(farRateText(rules)).toBe("ongkirnya dikonfirmasi lewat WA");
});

test("ongkir melewati 10 km dibulatkan per km lebih", () => {
  expect(deliveryFee({ ...rules, delivery_rate_per_kg: false }, "antar_jemput", 10, 3)).toBe(0);
  expect(deliveryFee({ ...rules, delivery_rate_per_kg: false }, "antar_jemput", 10.1, 3)).toBe(1000);
  expect(deliveryFee({ ...rules, delivery_rate_per_kg: false }, "antar_jemput", 11, 3)).toBe(1000);
});

test("rumus per kg tidak pernah gratis di luar radius untuk pesanan satuan", () => {
  expect(deliveryFee({ ...rules, delivery_rate_per_kg: true }, "antar_jemput", 12, 0)).toBe(2000);
});
