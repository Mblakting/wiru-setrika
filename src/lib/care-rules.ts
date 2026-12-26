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
    reason: condition === "payet" ? "Hiasan sensitif panas" : fabric === "halus" ? "Bahan sensitif panas" : fabric === "sprei" ? "Pastikan dulu barang ini kami terima" : "Bisa masuk setrika kiloan",
    tips: [fabricTip[fabric], conditionTip[condition]].filter((t): t is string => !!t),
  };
}
