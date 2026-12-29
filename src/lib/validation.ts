import { z } from "zod";
import { MAX_KM } from "./pricing";

/** 08xx, +628xx, 6208xx -> 628xx. null bila bukan nomor seluler Indonesia. */
export function normalizeWa(input: string): string | null {
  const n = input.replace(/[\s.\-()]/g, "").replace(/^\+/, "").replace(/^620?8/, "628").replace(/^08/, "628");
  return /^628\d{7,12}$/.test(n) ? n : null;
}

export const bookingSchema = z.object({
  name: z.string().trim().min(2, "Isi nama minimal 2 huruf").max(60),
  whatsapp: z.string().max(20).refine((v) => normalizeWa(v) !== null, "Nomor WA tidak dikenali, contoh 0812xxxxxxx"),
  method: z.enum(["antar_sendiri", "antar_jemput"]),
  distanceKm: z.number().nullable(),
  address: z.string().trim().max(200),
  pickupAt: z.iso.datetime({ offset: true }).nullable(),
  items: z.array(z.object({ serviceId: z.uuid(), qty: z.number() }).strict()).min(1).max(20),
  notes: z.string().trim().max(300),
  consent: z.literal(true, "Persetujuan wajib dicentang"),
  website: z.string().max(200),
}).strict().superRefine((v, ctx) => {
  // antar sendiri: jarak diabaikan, buildBooking menyimpannya sebagai null
  if (v.method !== "antar_jemput") return;
  if (v.distanceKm !== null && (v.distanceKm < 0 || v.distanceKm > MAX_KM)) ctx.addIssue({ code: "custom", path: ["distanceKm"], message: `Jarak diisi 0 sampai ${MAX_KM} km` });
  if (v.address.length < 5) ctx.addIssue({ code: "custom", path: ["address"], message: "Isi alamat jemput" });
  if (v.distanceKm === null) ctx.addIssue({ code: "custom", path: ["distanceKm"], message: "Isi perkiraan jarak" });
  if (!v.pickupAt) ctx.addIssue({ code: "custom", path: ["pickupAt"], message: "Pilih jadwal jemput" });
});
export type BookingInput = z.infer<typeof bookingSchema>;

export const fieldErrors = (e: z.ZodError) => Object.fromEntries(e.issues.map((i) => [String(i.path[0]), i.message]));

/** Pelacakan publik hanya menerima satu kode pendek; respons invalid tidak membedakan kode yang ada/tidak. */
export const trackSchema = z.object({ code: z.string().trim().max(16) }).strict();
/** Normalize the text users paste from a booking link without widening the API payload. */
export function normalizeTrackingInput(raw: string): string {
  const hash = raw.lastIndexOf("#");
  let candidate = hash >= 0 ? raw.slice(hash + 1) : raw;
  if (hash < 0) {
    const prefix = candidate.match(/^[^:]{1,40}:\s*/);
    if (prefix) candidate = candidate.slice(prefix[0].length);
  }
  candidate = candidate.split("?", 1)[0];
  return candidate.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

export function parseTrackCode(input: unknown): string | null {
  const parsed = trackSchema.safeParse(input);
  if (!parsed.success) return null;
  const code = parsed.data.code.toUpperCase().replace(/[\s-]/g, "");
  return /^[A-HJKMNP-Z2-9]{8}$/.test(code) ? code : null;
}
