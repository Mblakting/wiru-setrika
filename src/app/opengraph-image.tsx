import { ImageResponse } from "next/og";

export const alt = "Wiru Setrika — estimasi biaya setrika sebelum antar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#FAFAFC", color: "#16222B", padding: "72px 84px", borderTop: "14px solid #1F4E86", fontFamily: "Arial, sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="80" height="80" viewBox="0 0 64 64" fill="none">
            <rect width="64" height="64" rx="16" fill="#1F4E86" />
            <path d="M13 43 25 18l7 13 7-13 12 25H13Z" fill="#FFFFFF" />
            <path d="m21 43 11-22 11 22" stroke="#1F4E86" strokeWidth="3" strokeLinejoin="round" />
            <path d="M15 49h34" stroke="#E5EDF6" strokeWidth="3.2" strokeLinecap="round" />
          </svg>
          <div style={{ fontSize: 30, fontWeight: 700, color: "#44535E" }}>Jasa setrika di Ngawen, Klaten</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 80, fontWeight: 800, letterSpacing: -3, color: "#16222B" }}>Wiru Setrika</div>
          <div style={{ fontSize: 34, color: "#44535E" }}>Tahu perkiraan biaya sebelum antar</div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 24, color: "#1F4E86", fontWeight: 600 }}>
          <div style={{ border: "2px solid #1F4E86", background: "#E5EDF6", borderRadius: 999, padding: "12px 24px" }}>Nota transparan</div>
          <div style={{ border: "2px solid #1F4E86", background: "#FFFFFF", borderRadius: 999, padding: "12px 24px" }}>Cek bahan</div>
          <div style={{ border: "2px solid #1F4E86", background: "#FFFFFF", borderRadius: 999, padding: "12px 24px" }}>Lacak dengan kode</div>
        </div>
      </div>
    ),
    size,
  );
}
