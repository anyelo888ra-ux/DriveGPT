import VisionLab from "../components/VisionLab";

export default function CamerasApp() {
  return <main style={{ padding: 20, color: "#e7f1f5", background: "#080d12", minHeight: "100vh" }}>
    <a href="/" style={{ color: "#31e0c0", textDecoration: "none", fontSize: 12 }}>← BACK TO DRIVEGPT</a>
    <h1 style={{ margin: "18px 0 6px" }}>Virtual camera system</h1>
    <p style={{ color: "#8296a2", margin: "0 0 20px" }}>Explore the GPTCar 1 sensor scene from multiple virtual camera angles.</p>
    <VisionLab />
  </main>;
}
