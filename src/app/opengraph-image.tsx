import { ImageResponse } from "next/og";

export const alt = "Vrosk Energies: Powering Africa’s energy future";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Default social preview: brand navy, green flame mark and the hero headline.
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0a1d3a", padding: 72, color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="44" height="64" viewBox="0 0 44 64">
            <path d="M24 0C30 14 44 24 44 40c0 13-10 24-22 24C10 64 0 53 0 41 0 30 8 22 14 15c0 9 4 15 10 19-2-12 0-22 0-34z" fill="#35d28f" />
          </svg>
          <span style={{ fontSize: 34, letterSpacing: 2 }}>VROSK ENERGIES</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 92, lineHeight: 1, letterSpacing: -4 }}>Powering Africa’s</span>
          <span style={{ fontSize: 92, lineHeight: 1, letterSpacing: -4 }}>Energy Future.</span>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "rgba(255,255,255,0.7)" }}>Oil and gas solutions across the value chain · Lagos, Nigeria</div>
      </div>
    ),
    size,
  );
}
