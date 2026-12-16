"use client";

import { useEffect, useMemo, useState } from "react";
import { BrainCircuit, CarFront, Compass, Gamepad2, MapPin, Play, Pause, RotateCcw, Route, Timer, Trophy, Zap } from "lucide-react";

type Game = "none" | "signs" | "parking";
const places = [{name:"Central Station",x:20,y:22},{name:"Downtown",x:55,y:18},{name:"Residential",x:78,y:42},{name:"Tech Park",x:35,y:67},{name:"Industrial Port",x:76,y:78},{name:"City Hospital",x:17,y:83}];

export default function DriveOSHub() {
  const [duration,setDuration] = useState(5);
  const [training,setTraining] = useState(false);
  const [elapsed,setElapsed] = useState(0);
  const [trained,setTrained] = useState(false);
  const [selected,setSelected] = useState(1);
  const [route,setRoute] = useState(false);
  const [autopilot,setAutopilot] = useState(false);
  const [distance,setDistance] = useState(0);
  const [game,setGame] = useState<Game>("none");
  const [score,setScore] = useState(0);
  const [signIndex,setSignIndex] = useState(0);
  const [parkStep,setParkStep] = useState(0);\n  const [generation,setGeneration] = useState(0);\n  const [robotaxiActive,setRobotaxiActive] = useState(false);\n  const [soundEnabled,setSoundEnabled] = useState(true);\n  const [trafficEnabled,setTrafficEnabled] = useState(true);

  useEffect(() => {
    if (!training) return;
    const id = window.setInterval(() => setElapsed(v => {
      if (v + 1 >= duration * 60) { setTraining(false); setTrained(true); return duration * 60; }
      return v + 1;
    }), 1000);
    return () => window.clearInterval(id);
  }, [training,duration]);

  useEffect(() => {
    if (!autopilot) return;
    const id = window.setInterval(() => setDistance(v => v + 0.02), 1000);
    return () => window.clearInterval(id);
  }, [autopilot]);

  const progress = Math.min(100, elapsed / (duration * 60) * 100);
  const timeline = useMemo(() => ["Collecting driving samples","Analyzing steering and speed","Evaluating road scenarios","Validating safety rules","Preparing session report"],[]);
  const startTraining = () => { setElapsed(0); setTrained(false); setTraining(true); };
  const resetTraining = () => { setTraining(false); setElapsed(0); setTrained(false); };

  return <section className="driveos-hub">
    <div className="hub-heading"><div><div className="eyebrow">DRIVEOS · APP CENTER</div><h3>Interactive vehicle apps</h3></div><span className="module-state live">LOCAL SIMULATION</span></div>
    <div className="hub-grid">
      <article className="hub-card" id="training-app">
        <div className="hub-card-title"><BrainCircuit/><div><b>AI Training Lab</b><small>Session training & replay</small></div><span className="hub-status">{trained ? "SESSION DONE" : training ? "TRAINING" : "READY"}</span></div>
        <p className="hub-description">Inicia una sesión de entrenamiento supervisada. El proceso puede durar de 5 minutos a 1 hora según la duración elegida.</p>
        <label className="hub-label">TRAINING DURATION</label>
        <div className="duration-row">{[5,15,30,60].map(v=><button key={v} className={duration===v?"chosen":""} disabled={training} onClick={()=>setDuration(v)}>{v===60?"1 HOUR":v+" MIN"}</button>)}</div>
        <div className="train-progress"><div><span>{training?"SESSION IN PROGRESS":trained?"SESSION COMPLETED":"WAITING TO START"}</span><b>{Math.floor(elapsed/60).toString().padStart(2,"0")}:{(elapsed%60).toString().padStart(2,"0")} / {duration}:00</b></div><div className="progress-track"><i style={{width:progress+"%"}}/></div></div>
        <div className="train-actions"><button className="hub-primary" onClick={startTraining} disabled={training}><Play size={14}/> {trained?"TRAIN AGAIN":"START TRAINING"}</button><button className="hub-secondary" onClick={resetTraining}><RotateCcw size={14}/> RESET</button></div>
        <div className="timelapse"><div className="timelapse-head"><span><Timer size={14}/> TRAINING TIMELAPSE</span><span>{trained?"REPLAY READY":"PREVIEW"}</span></div><div className="timeline-track">{timeline.map((t,i)=><div key={t} className={progress >= (i+1)*20 || trained ? "done":""}><i/>{t}</div>)}</div><p>{trained?"La sesión de demostración terminó. El resultado es un informe local, no un modelo autónomo entrenado.":"Vista de etapas estimadas; la animación resume el flujo, no acelera el entrenamiento real."}</p></div>
      </article>

      <article className="hub-card" id="navigation-app">
        <div className="hub-card-title"><Compass/><div><b>Navigation</b><small>World map & route planner</small></div><span className="hub-status">LIVE</span></div>
        <div className="nav-map" role="img" aria-label="Mapa esquemático de la ciudad DriveGPT"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M-5 48 L105 48 M48 -5 L48 105 M10 10 L90 90 M5 85 L90 15" stroke="#526c73" strokeWidth="5" fill="none"/><path d="M20 22 L55 18 L78 42" stroke="#31e0c0" strokeWidth="1.6" strokeDasharray="3 2" fill="none"/></svg>{places.map((p,i)=><button key={p.name} style={{left:p.x+"%",top:p.y+"%"}} className={selected===i?"map-point selected":"map-point"} onClick={()=>{setSelected(i);setRoute(false)}} title={p.name}><i/>{p.name}</button>)}</div>
        <div className="destination-row"><span><MapPin size={14}/> DESTINATION</span><b>{places[selected].name}</b></div>
        <button className="hub-primary full" onClick={()=>setRoute(true)}><Route size={14}/> {route?"ROUTE CALCULATED":"CALCULATE ROUTE"}</button>
        {route&&<p className="route-result">Demo route: GPTCar 1 → {places[selected].name}. Distance and ETA are illustrative.</p>}
      </article>

      <article className="hub-card" id="vehicle-app">
        <div className="hub-card-title"><CarFront/><div><b>GPTCar 1</b><small>Vehicle telemetry & autopilot</small></div><span className="hub-status">{autopilot?"AUTO DRIVE":"MANUAL"}</span></div>
        <div className="telemetry-grid"><div><small>SPEED</small><b>{autopilot?"32":"0"} <i>km/h</i></b></div><div><small>BATTERY</small><b>96 <i>%</i></b></div><div><small>TRIP</small><b>{distance.toFixed(2)} <i>km</i></b></div><div><small>GEAR</small><b>{autopilot?"D":"P"}</b></div></div>
        <div className="autopilot-banner"><Zap size={17}/><span><b>Autopilot sandbox</b><small>Recorrido automático ficticio dentro de DriveOS.</small></span><button onClick={()=>setAutopilot(v=>!v)}>{autopilot?"STOP":"START"}</button></div>
        <p className="hub-footnote">No se conecta a vehículos reales. El movimiento es una simulación de interfaz independiente del motor 3D.</p>
      </article>

      <article className="hub-card" id="games-store">
        <div className="hub-card-title"><Gamepad2/><div><b>Games Store</b><small>Mini games for DriveOS</small></div><span className="hub-status">2 GAMES</span></div>
        {game==="none" ? <div className="games-list"><button onClick={()=>{setGame("signs");setScore(0);setSignIndex(0)}}><span className="game-cover">🚦</span><span><b>Traffic Signs Quiz</b><small>Aprende señales · 3 preguntas</small></span><Play size={15}/></button><button onClick={()=>{setGame("parking");setScore(0);setParkStep(0)}}><span className="game-cover">🅿️</span><span><b>Parking Challenge</b><small>Completa una secuencia de estacionamiento</small></span><Play size={15}/></button></div> :
        <div className="mini-game"><div className="mini-game-top"><b>{game==="signs"?"TRAFFIC SIGNS QUIZ":"PARKING CHALLENGE"}</b><button onClick={()=>setGame("none")}>EXIT</button></div>
          {game==="signs" ? <><p className="quiz-symbol">{["🛑","🚸","⛔"][signIndex%3]}</p><p>{["¿Qué indica esta señal?","¿Qué indica esta señal?","¿Qué indica esta señal?"][signIndex%3]}</p><div className="quiz-options">{(signIndex%3===0?["Stop","Hospital","Parking"]:signIndex%3===1?["School crossing","One way","Fuel"]:["No entry","Turn right","Bus stop"]).map((a,i)=><button key={a} onClick={()=>{if(i===0)setScore(s=>s+1);if(signIndex===2)setGame("none");else setSignIndex(s=>s+1)}}>{a}</button>)}</div><small>Question {signIndex+1}/3 · Score {score}</small></> :
          <><p className="quiz-symbol">🚗</p><p>{["Find the parking bay","Align the vehicle","Park complete!"][parkStep]}</p><button className="hub-primary" onClick={()=>{if(parkStep===2){setScore(s=>s+1);setGame("none")}else setParkStep(s=>s+1)}}>{parkStep===2?"FINISH":"NEXT STEP"}</button></>}
        </div>}
      </article>
    </div>
    <article className="hub-card" id="brain-app">
      <div className="hub-card-title"><BrainCircuit/><div><b>Brain · Neural Core</b><small>Observer status & generations</small></div><span className="hub-status">OBSERVER</span></div>
      <div className="brain-app-visual"><svg viewBox="0 0 240 94" role="img" aria-label="SVG neural network"><g stroke="#31e0c0" strokeOpacity=".55" strokeWidth="1.5"><path d="M18 47 78 15 160 30 220 18M18 47 78 47 160 30 220 76M18 47 78 78 160 64 220 18M78 15 160 64M78 78 160 30"/></g><g fill="#31e0c0"><circle cx="18" cy="47" r="7"/><circle cx="78" cy="15" r="6"/><circle cx="78" cy="47" r="6"/><circle cx="78" cy="78" r="6"/><circle cx="160" cy="30" r="6"/><circle cx="160" cy="64" r="6"/><circle cx="220" cy="18" r="7"/><circle cx="220" cy="76" r="7"/></g></svg></div>
      <div className="brain-app-stats"><span>GENERATIONS <b>{generation}</b></span><span>MODEL <b>RULE-BASED OBSERVER</b></span></div>
      <button className="hub-primary full" onClick={()=>setGeneration(v=>v+1)}><Zap size={14}/> RUN DEMO GENERATION</button>
      <p className="hub-footnote">Generaciones de demostración para probar la interfaz; no son entrenamiento neuronal ni pesos de un modelo real.</p>
    </article>
    <article className="hub-card" id="robotaxi-app">
      <div className="hub-card-title"><Route/><div><b>Robotaxi</b><small>Passenger trip manager</small></div><span className="hub-status">{robotaxiActive?"ON TRIP":"IDLE"}</span></div>
      <div className="robotaxi-trip"><div><small>PICKUP</small><b>Central Station</b></div><div className="trip-line"/><div><small>DESTINATION</small><b>{places[selected].name}</b></div></div>
      <button className="hub-primary full" onClick={()=>setRobotaxiActive(v=>!v)}>{robotaxiActive?"END DEMO TRIP":"REQUEST ROBOTAXI"}</button>
      <p className="hub-footnote">{robotaxiActive?"Viaje virtual en curso. No hay pasajeros ni vehículo real.":"Reserva de viaje de demostración dentro de DriveOS."}</p>
    </article>
    <article className="hub-card" id="settings-app">
      <div className="hub-card-title"><Zap/><div><b>Settings</b><small>Simulator preferences</small></div><span className="hub-status">LOCAL</span></div>
      <div className="settings-options"><label>Simulation sound <input type="checkbox" checked={soundEnabled} onChange={e=>setSoundEnabled(e.target.checked)}/></label><label>Traffic visuals <input type="checkbox" checked={trafficEnabled} onChange={e=>setTrafficEnabled(e.target.checked)}/></label></div>
      <p className="hub-footnote">Preferencias visuales de la interfaz. Algunas opciones todavía no están conectadas al motor 3D.</p>
    </article>
    <div className="hub-disclaimer">DRIVEGPT APPS · Training, navigation and games are local demonstrations. No real-world driving or machine-learning model training is performed.</div>
  </section>;
}
