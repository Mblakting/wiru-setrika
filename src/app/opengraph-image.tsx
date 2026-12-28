import { ImageResponse } from "next/og";

export const alt = "Wiru Setrika — estimasi biaya setrika sebelum antar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f5f0e8", color: "#342b55", padding: "72px 84px", fontFamily: "Arial, sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <svg width="88" height="88" viewBox="0 0 64 64" fill="none">
            <rect width="64" height="64" rx="16" fill="#f5f0e8" />
            <path d="M12 43 25 18l7 13 7-13 13 25H12Z" fill="#6250a4" />
            <path d="m20 43 12-23 12 23" stroke="#f5f0e8" strokeWidth="3" strokeLinejoin="round" />
            <path d="M15 48h34" stroke="#342b55" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <div style={{ fontSize: 32, fontWeight: 700 }}>Jasa setrika di Ngawen, Klaten</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 76, fontWeight: 800, letterSpacing: -3 }}>Wiru Setrika</div>
          <div style={{ fontSize: 34 }}>Tahu perkiraan biaya sebelum antar</div>
        </div>
        <div style={{ display: "flex", gap: 18, fontSize: 24 }}>
          <div style={{ border: "2px solid #6250a4", borderRadius: 24, padding: "12px 22px" }}>Nota transparan</div>
          <div style={{ border: "2px solid #6250a4", borderRadius: 24, padding: "12px 22px" }}>Cek bahan</div>
          <div style={{ border: "2px solid #6250a4", borderRadius: 24, padding: "12px 22px" }}>Lacak dengan kode</div>
        </div>
      </div>
    ),
    size,
  );
}
