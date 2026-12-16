import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "DriveGPT — Teaching AI to Drive";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "58px 66px", background: "linear-gradient(135deg,#06111f 0%,#0a2634 55%,#07101d 100%)", color: "white", fontFamily: "Arial" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <div style={{ width: 76, height: 76, borderRadius: 20, background: "linear-gradient(135deg,#35f4d0,#168bff)", display: "flex", alignItems: "center", justifyContent: "center", color: "#06111f", fontSize: 44, fontWeight: 900 }}>D</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 900, letterSpacing: -3 }}>Drive<span style={{ color: "#35e7ca" }}>GPT</span></div>
          <div style={{ color: "#9ebac7", fontSize: 18, letterSpacing: 4 }}>VIRTUAL AUTONOMY LAB</div>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 700 }}>
          <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.1 }}>Teaching AI to <span style={{ color: "#35e7ca" }}>Drive.</span></div>
          <div style={{ marginTop: 20, fontSize: 23, color: "#b5cbd5" }}>An open-world 3D autonomous driving simulator powered by a hybrid AI brain.</div>
          <div style={{ display: "flex", gap: 12, marginTop: 34, flexWrap: "wrap" }}>
            {["GPTCar 1","DriveOS","Hybrid AI","Open World","Robotaxi"].map((item) => <div key={item} style={{ border: "1px solid #286575", borderRadius: 999, padding: "10px 16px", color: "#8ff8e5", fontSize: 17 }}>{item}</div>)}
          </div>
        </div>
        <div style={{ width: 260, height: 260, borderRadius: 130, border: "2px solid #1b9b9a", background: "radial-gradient(circle,#164a58 0%,#0b1a2a 68%)", display: "flex", alignItems: "center", justifyContent: "center", color: "#45f4d3", fontSize: 130 }}>✦</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #24505d", paddingTop: 20, color: "#87a9b7", fontSize: 18 }}>
        <span>DRIVEGPT · OPEN SOURCE PROJECT</span><span>Explore. Learn. Drive.</span>
      </div>
    </div>,
    { ...size }
  );
}