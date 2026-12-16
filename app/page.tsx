import { Activity, BrainCircuit, Camera, CarFront, CircleDot, Compass, Map, RadioTower, ShieldCheck, Smartphone, Sparkles, Waypoints, Eye, Gamepad2 } from "lucide-react";
import VisionLab from "../components/VisionLab";
import DriveOSHub from "../components/DriveOSHub";

const metrics = [
  { label: "3D VISION", value: "LIVE", unit: "virtual scene", icon: Eye },
  { label: "AI GENERATION", value: "00", unit: "not trained", icon: BrainCircuit },
  { label: "SAFETY CORE", value: "ACTIVE", unit: "simulation guard", icon: ShieldCheck },
  { label: "ROBOTAXI", value: "IDLE", unit: "no active trips", icon: RadioTower }
];

const modules = [
  { name: "Brain", detail: "Neural model & generations", icon: BrainCircuit, state: "PLANNED" },
  { name: "Cameras", detail: "3D virtual sensor views", icon: Camera, state: "LIVE" },
  { name: "Navigation", detail: "World map & routes", icon: Compass, state: "LIVE" },
  { name: "Vehicle", detail: "GPTCar 1 telemetry", icon: CarFront, state: "LIVE" },
  { name: "Robotaxi", detail: "Passenger trip manager", icon: Waypoints, state: "PLANNED" },
  { name: "Games Store", detail: "Mini games for DriveOS", icon: Gamepad2, state: "LIVE" },
  { name: "Settings", detail: "Simulator preferences", icon: Smartphone, state: "PLANNED" }
];

export default function Home() {
  return (
    <main className="shell">
      <aside className="sidebar">
        <a className="brand" href="#"><span className="brand-mark"><CarFront size={22}/></span><span>DRIVE<span className="accent">GPT</span><small>VIRTUAL AUTONOMY LAB</small></span></a>
        <div className="side-label">WORKSPACE</div>
        <a className="nav-item active" href="#overview"><Activity size={17}/> Overview</a>
        <a className="nav-item" href="#vehicle"><CarFront size={17}/> GPTCar 1</a>
        <a className="nav-item" href="#vision"><Eye size={17}/> 3D Vision</a>
        <a className="nav-item" href="#world"><Map size={17}/> World Map</a>
        <a className="nav-item" href="#driveos"><Smartphone size={17}/> DriveOS</a>
        <div className="side-label">SYSTEM</div>
        <a className="nav-item" href="#brain"><BrainCircuit size={17}/> AI Brain</a>
        <a className="nav-item" href="#safety"><ShieldCheck size={17}/> Safety Core</a>
        <div className="sidebar-bottom"><span className="online-dot"/> LOCAL SIMULATOR<br/><small>No real vehicle connection</small></div>
      </aside>

      <section className="main-area" id="overview">
        <header className="topbar"><div><div className="eyebrow">AUTONOMOUS SYSTEMS / CONTROL CENTER</div><h1>Simulation overview</h1></div><div className="top-status"><span className="online-dot"/> SYSTEM STANDBY <span className="version">v0.2.0</span></div></header>

        <section className="welcome">
          <div><div className="eyebrow cyan">PROJECT DRIVEGPT</div><h2>Teaching AI to <span className="accent">Drive.</span></h2><p>Explore the virtual city through GPTCar 1&apos;s 3D camera lab.</p><div className="welcome-tags"><span><CircleDot size={13}/> GPTCar 1</span><span><Map size={13}/> 3D city scene</span><span><ShieldCheck size={13}/> Safety-first</span></div></div>
          <div className="welcome-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="car-graphic"><CarFront size={76} strokeWidth={1.1}/></div><div className="art-caption">GPTCAR 1 <span>· SIMULATION</span></div></div>
        </section>

        <section className="metric-grid" id="vehicle">
          {metrics.map(({label,value,unit,icon:Icon}) => <article className="metric-card" key={label}><div className="metric-head"><span>{label}</span><Icon size={17}/></div><div className="metric-value">{value}<small>{unit}</small></div></article>)}
        </section>

        <section className="vision-section" id="vision">
          <div className="section-heading"><div><div className="eyebrow">PERCEPTION SYSTEM</div><h3>Live 3D vision</h3></div><span className="muted">VIRTUAL CAMERAS · GPTCAR 1</span></div>
          <VisionLab />
        </section>

        <section className="world-section" id="world"><div className="section-heading"><div><div className="eyebrow">OPEN WORLD</div><h3>World navigation</h3></div><span className="muted">SIMULATED CITY · EXPANSION MAP</span></div><div className="world-map"><div className="map-road map-road-a"/><div className="map-road map-road-b"/><div className="map-road map-road-c"/><div className="map-block block-a">DOWNTOWN</div><div className="map-block block-b">RESIDENTIAL</div><div className="map-block block-c">INDUSTRIAL</div><div className="map-pin">GPTCAR 1 <i/></div></div><div className="world-shortcuts"><a href="#vision">Open driving view ↗</a><a href="#brain">AI Brain ↗</a><a href="#safety">Safety systems ↗</a></div></section>

        <div className="section-heading" id="driveos"><div><div className="eyebrow">VEHICLE INTERFACE</div><h3>DriveOS applications</h3></div><span className="muted">6 MODULES · INITIAL SETUP</span></div>
        <section className="module-grid">
          {modules.map(({name,detail,icon:Icon,state}) => <article className="module-card" key={name}><div className="module-icon"><Icon size={20}/></div><div className="module-copy"><strong>{name}</strong><span>{detail}</span></div><span className={state === "LIVE" ? "module-state live" : "module-state"}>{state}</span></article>)}
        </section>

        <DriveOSHub />

        <section className="bottom-grid">
          <article className="panel" id="brain"><div className="panel-title"><span><BrainCircuit size={17}/> AI BRAIN</span><span className="pill">NOT TRAINED</span></div><div className="brain-placeholder"><svg className="brain-static-svg" viewBox="0 0 180 86" role="img" aria-label="DriveGPT adaptive observer network"><g stroke="#31e0c0" strokeWidth="1.6" strokeOpacity=".6"><path d="M18 43 70 12 158 25M18 43 70 43 158 25M18 43 70 74 158 61M70 12 158 61M70 74 158 25"/></g><g fill="#31e0c0"><circle cx="18" cy="43" r="7"/><circle cx="70" cy="12" r="7"/><circle cx="70" cy="43" r="7"/><circle cx="70" cy="74" r="7"/><circle cx="158" cy="25" r="7"/><circle cx="158" cy="61" r="7"/></g></svg><strong>Adaptive observer initialized</strong><p>DriveGPT analiza telemetría y aprende patrones durante la sesión. No es todavía un modelo autónomo entrenado.</p></div></article>
          <article className="panel" id="safety"><div className="panel-title"><span><ShieldCheck size={17}/> SAFETY CORE</span><span className="pill green">SIMULATION ONLY</span></div><div className="safety-list"><div><ShieldCheck size={16}/><span>Virtual-only environment</span><b>ON</b></div><div><ShieldCheck size={16}/><span>Independent safety layer</span><b>PLANNED</b></div><div><ShieldCheck size={16}/><span>Collision prevention</span><b>PLANNED</b></div></div></article>
        </section>
        <footer><span>DRIVEGPT © 2026</span><span><Sparkles size={13}/> BUILT FOR VIRTUAL AUTONOMY RESEARCH</span><span>NO REAL-WORLD VEHICLE CONTROL</span></footer>
      </section>
    </main>
  );
}
