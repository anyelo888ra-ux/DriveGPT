import VisionLab from "../components/VisionLab";
import DriveOSHub from "../components/DriveOSHub";

export default function Home() {
  return (
    <main className="cockpit-shell">
      <header className="cockpit-topbar">
        <div className="cockpit-brand"><span className="cockpit-brand-mark">◈</span><span>DRIVE<span>GPT</span><small>GPTCAR 1 · VEHICLE OS</small></span></div>
        <div className="cockpit-status"><i/> SIMULATOR ONLINE <span>LOCAL WORLD</span></div>
      </header>
      <VisionLab />
      <details className="cockpit-apps">
        <summary><span>▦</span> DRIVEOS APP DRAWER <small>Navigation · Vehicle · Brain · Robotaxi · Games · Settings</small></summary>
        <DriveOSHub />
      </details>
      <footer className="cockpit-footer"><span>DRIVEGPT / VIRTUAL AUTONOMY</span><span>SIMULATION ONLY · NO REAL VEHICLE CONNECTION</span></footer>
    </main>
  );
}
