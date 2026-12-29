export const fabrics = [["katun", "Katun atau kemeja"], ["batik", "Batik atau lurik"], ["halus", "Sutra, brokat, atau tipis"], ["tebal", "Jeans atau kain tebal"], ["sprei", "Sprei atau sarung bantal"]] as const;
export const conditions = [["biasa", "Biasa"], ["kusut", "Kusut membandel"], ["sablon", "Ada sablon atau bordir"], ["payet", "Pakaian pesta atau berpayet"]] as const;
export type Fabric = (typeof fabrics)[number][0];
export type Condition = (typeof conditions)[number][0];

const fabricTip: Record<Fabric, string> = {
  katun: "Panas sedang sampai tinggi, sesuaikan dengan label pakaian",
  batik: "Setrika dari sisi dalam dengan panas rendah sampai sedang",
  halus: "Panas rendah dengan kain pelapis, sebagian bahan tidak boleh disetrika",
  tebal: "Panas sesuai label, warna gelap disetrika dari sisi dalam agar tidak mengilap",
  sprei: "Lipat sesuai lebar papan dan pastikan benar-benar kering",
};
const conditionTip: Record<Condition, string | null> = {
  biasa: null,
  kusut: "Beri tahu kami, kusut membandel bisa perlu waktu lebih lama",
  sablon: "Sablon dan bordir tidak boleh terkena setrika langsung",
  payet: "Payet dan manik bisa rusak oleh panas, kirim foto dulu",
};

/** Aturan berurutan: bahan atau kondisi sensitif selalu minta konfirmasi dulu. */
export function careAdvice(fabric: Fabric, condition: Condition) {
  const confirm = fabric === "halus" || fabric === "sprei" || condition === "payet";
  return {
    slug: "setrika-kiloan",
    confirm,
    reason: condition === "payet" ? "Hiasan sensitif panas" : fabric === "halus" ? "Bahan sensitif panas" : fabric === "sprei" ? "Pastikan dulu barang ini kami terima" : "Bahan dan kondisinya sesuai untuk layanan kiloan",
    tips: [fabricTip[fabric], conditionTip[condition]].filter((t): t is string => !!t),
  };
}

/** Stable URL token built only from the choices shown by the local care wizard. */
export function careCode(fabric: Fabric, condition: Condition): string {
  return `${fabric}-${condition}`;
}

/** Convert an allowlisted wizard token into a short, fixed-format booking note. */
export function careNoteFromCode(code: unknown): string | null {
  if (typeof code !== "string") return null;
  const [fabricCode, conditionCode, ...extra] = code.split("-");
  if (extra.length || !fabrics.some(([value]) => value === fabricCode) || !conditions.some(([value]) => value === conditionCode)) return null;
  const fabricLabel = fabrics.find(([value]) => value === fabricCode)![1].toLowerCase();
  const conditionLabel = conditions.find(([value]) => value === conditionCode)![1].toLowerCase();
  const advice = careAdvice(fabricCode as Fabric, conditionCode as Condition);
  if (advice.confirm) return null;
  const tips = advice.tips;
  return `Dari Cek Bahan: ${fabricLabel}; kondisi ${conditionLabel}${tips.length ? ` — ${tips.join("; ")}` : ""}`;
}
