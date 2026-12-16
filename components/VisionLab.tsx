"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Camera, Eye, RotateCcw, Gauge, Keyboard } from "lucide-react";
import { DriveGPTLearner } from "../engine/ai/DriveGPTCore";

type CameraMode = "chase" | "front" | "top" | "left" | "cockpit";
type DriveKeys = { forward: boolean; reverse: boolean; left: boolean; right: boolean; brake: boolean };
type Telemetry = { speed: number; steering: number; position: [number, number, number] };

function RoadMarkings() {
  return <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, 0]} receiveShadow>
      <planeGeometry args={[18, 280]} />
      <meshStandardMaterial color="#17252d" roughness={0.95} />
    </mesh>
    {Array.from({ length: 56 }, (_, i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.045, -138 + i * 5]}>
      <planeGeometry args={[0.13, 2.2]} /><meshBasicMaterial color="#d2e5df" />
    </mesh>)}
    {[-5.3, 5.3].map(x => <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, -0.04, 0]}>
      <planeGeometry args={[0.12, 280]} /><meshBasicMaterial color="#31d8bd" />
    </mesh>)}
  </group>;
}

function Building({ position, size, tint }: { position: [number, number, number]; size: [number, number, number]; tint: string }) {
  return <group position={position}>
    <mesh position={[0, size[1] / 2, 0]} castShadow receiveShadow>
      <boxGeometry args={size} /><meshStandardMaterial color={tint} roughness={0.82} />
    </mesh>
    {Array.from({ length: Math.max(2, Math.floor(size[1] / 1.5)) }, (_, row) =>
      Array.from({ length: 2 }, (_, col) => <mesh key={row + "-" + col} position={[(col ? 1 : -1) * size[0] * 0.23, 0.7 + row * 1.35, size[2] / 2 + 0.012]}>
        <planeGeometry args={[0.48, 0.62]} /><meshBasicMaterial color={row % 2 ? "#315c67" : "#4c8b8c"} />
      </mesh>
      ))}
  </group>;
}

function Vehicle({ position, color, player = false, rotation = 0 }: { position: [number, number, number]; color: string; player?: boolean; rotation?: number }) {
  return <group position={position} rotation={[0, rotation, 0]}>
    <mesh position={[0, 0.48, 0]} castShadow>
      <boxGeometry args={[player ? 1.8 : 1.55, 0.65, player ? 3.5 : 3]} />
      <meshStandardMaterial color={color} metalness={0.35} roughness={0.38} />
    </mesh>
    <mesh position={[0, 0.98, -0.25]} castShadow>
      <boxGeometry args={[1.35, 0.55, 1.65]} /><meshStandardMaterial color="#16323d" metalness={0.25} roughness={0.25} />
    </mesh>
    {[-0.48, 0.48].flatMap(x => [-1, 1].map(z => <mesh key={x + ":" + z} position={[x, 0.28, z * 1.05]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.27, 0.27, 0.16, 16]} /><meshStandardMaterial color="#080d11" />
    </mesh>))}
    {player && <mesh position={[0, 1.55, 0]}><boxGeometry args={[0.09, 0.09, 0.09]} /><meshBasicMaterial color="#31e0c0" /></mesh>}
  </group>;
}

function Scene({ mode, keys, onTelemetry, resetToken }: { mode: CameraMode; keys: { current: DriveKeys }; onTelemetry: (data: Telemetry) => void; resetToken: number }) {
  const { camera } = useThree();
  const player = useRef<THREE.Group | null>(null);
  const speed = useRef(0);
  const steering = useRef(0);
  const telemetryClock = useRef(0);
  const target = useRef(new THREE.Vector3(0, 0.5, -5));
  const lastReset = useRef(resetToken);

  useEffect(() => {
    if (lastReset.current !== resetToken && player.current) {
      player.current.position.set(0, 0, 1);
      player.current.rotation.set(0, 0, 0);
      speed.current = 0;
      steering.current = 0;
      lastReset.current = resetToken;
      onTelemetry({ speed: 0, steering: 0, position: [0, 0, 1] });
    }
  }, [resetToken, onTelemetry]);

  useFrame((_, delta) => {
    const car = player.current;
    if (car) {
      const input = keys.current;
      const acceleration = input.forward ? 19 : input.reverse ? -12 : 0;
      if (input.brake) speed.current = THREE.MathUtils.damp(speed.current, 0, 8, delta);
      else if (acceleration !== 0) speed.current += acceleration * delta;
      else speed.current = THREE.MathUtils.damp(speed.current, 0, 1.15, delta);
      speed.current = THREE.MathUtils.clamp(speed.current, -12, 50);

      const steerInput = (input.left ? 1 : 0) - (input.right ? 1 : 0);
      steering.current = THREE.MathUtils.damp(steering.current, steerInput, 7, delta);
      const direction = speed.current >= 0 ? 1 : -1;
      car.rotation.y = THREE.MathUtils.damp(car.rotation.y, steering.current * 0.34 * direction, 5, delta);
      car.position.x += steering.current * Math.max(0.15, Math.abs(speed.current) / 22) * delta * 2.2;
      car.position.x = THREE.MathUtils.clamp(car.position.x, -5.5, 5.5);
      car.position.z -= speed.current * delta * 0.055;

      telemetryClock.current += delta;
      if (telemetryClock.current > 0.12) {
        telemetryClock.current = 0;
        onTelemetry({ speed: Math.round(Math.abs(speed.current) * 3.6), steering: Math.round(steering.current * 100), position: [Number(car.position.x.toFixed(1)), 0, Number(car.position.z.toFixed(1))] });
      }
    }

    const destinations: Record<CameraMode, [number, number, number]> = {
      chase: [0, 5.2, 10], front: [0, 2.8, -9], top: [0, 19, 3], left: [-11, 5.2, 1], cockpit: [0, 1.35, -0.35]
    };
    const p = player.current?.position;
    const base = p ? new THREE.Vector3(p.x, p.y, p.z) : new THREE.Vector3(0, 0, 1);
    const offset = new THREE.Vector3(...destinations[mode]);
    if (mode === "cockpit" && player.current) offset.applyQuaternion(player.current.quaternion);
    const next = mode === "cockpit" ? base.clone().add(offset) : base.clone().add(offset);
    camera.position.lerp(next, 1 - Math.exp(-delta * 3));
    target.current.lerp(base.clone().add(new THREE.Vector3(0, 0.5, -5)), 1 - Math.exp(-delta * 4));
    const forward = new THREE.Vector3(0, 1.25, -12);
    if (mode === "cockpit" && player.current) forward.applyQuaternion(player.current.quaternion);
    camera.lookAt(mode === "cockpit" ? base.clone().add(forward) : target.current);
  });

  return <>
    <color attach="background" args={["#08131b"]} /><fog attach="fog" args={["#08131b", 45, 240]} />
    <ambientLight intensity={1.3} /><directionalLight position={[8, 15, 8]} intensity={2.1} castShadow />
    <RoadMarkings />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 0]} receiveShadow><planeGeometry args={[300, 300]} /><meshStandardMaterial color="#101d23" /></mesh>
    {Array.from({ length: 30 }, (_, i) => <Building key={"l" + i} position={[-10 - (i % 2) * 2, 0, -130 + i * 9]} size={[5, 5 + (i % 3) * 2, 6]} tint={i % 2 ? "#1b3039" : "#203b43"} />)}
    {Array.from({ length: 30 }, (_, i) => <Building key={"r" + i} position={[10 + (i % 2) * 2, 0, -130 + i * 9]} size={[5, 7 + (i % 3) * 2, 6]} tint={i % 2 ? "#1b3039" : "#203b43"} />)}
    <group ref={player}>
      <Vehicle position={[0, 0, 0]} color="#21cdb4" player />
      <mesh position={[0, 1.12, 0.35]}><boxGeometry args={[1.55, 0.12, 0.65]} /><meshStandardMaterial color="#101a20" /></mesh>
      <mesh position={[0, 1.45, -0.25]}><boxGeometry args={[1.35, 0.55, 0.08]} /><meshStandardMaterial color="#193944" transparent opacity={0.45} /></mesh>
      <mesh position={[0, 1.25, 0.02]}><boxGeometry args={[0.52, 0.035, 0.08]} /><meshStandardMaterial color="#31e0c0" emissive="#0a6657" /></mesh>
    </group>
    <Vehicle position={[2.1, 0, -15]} color="#e3a64b" /><Vehicle position={[-2.2, 0, -27]} color="#5a9fe8" />
    <group position={[4.7, 0, -8]}>
      <mesh position={[0, 2.4, 0]}><boxGeometry args={[0.16, 4.8, 0.16]} /><meshStandardMaterial color="#647781" /></mesh>
      <mesh position={[0, 4.7, 0]}><boxGeometry args={[0.7, 1.35, 0.5]} /><meshStandardMaterial color="#202c32" /></mesh>
      {[0.35, 0, -0.35].map((y, i) => <mesh key={y} position={[0, 4.7 + y, 0.27]}><circleGeometry args={[0.12, 16]} /><meshBasicMaterial color={i === 0 ? "#e85d5d" : i === 1 ? "#d6b84c" : "#31e0a1"} /></mesh>)}
    </group>
  </>;
}

const modes: { id: CameraMode; label: string }[] = [
  { id: "chase", label: "CHASE" }, { id: "front", label: "FRONT" }, { id: "top", label: "TOP" }, { id: "left", label: "LEFT" }, { id: "cockpit", label: "INTERIOR" }
];

const emptyKeys = (): DriveKeys => ({ forward: false, reverse: false, left: false, right: false, brake: false });

export default function VisionLab() {
  const [mode, setMode] = useState<CameraMode>("chase");
  const [showDetections, setShowDetections] = useState(true);
  const [telemetry, setTelemetry] = useState<Telemetry>({ speed: 0, steering: 0, position: [0, 0, 1] });
  const [resetToken, setResetToken] = useState(0);
  const [cmdOpen, setCmdOpen] = useState(false);
  const learner = useRef(new DriveGPTLearner());
  const [brain, setBrain] = useState(learner.current.snapshot());
  const handleTelemetry = (data: Telemetry) => { setTelemetry(data); setBrain(learner.current.observe(data.speed, data.steering)); };
  const keys = useRef<DriveKeys>(emptyKeys());

  useEffect(() => {
    const map: Record<string, keyof DriveKeys> = { w: "forward", ArrowUp: "forward", s: "reverse", ArrowDown: "reverse", a: "left", ArrowLeft: "left", d: "right", ArrowRight: "right", " ": "brake" };
    const down = (event: KeyboardEvent) => {
      const key = map[event.key];
      if (!key) return;
      if (event.target instanceof HTMLElement && ["INPUT", "TEXTAREA"].includes(event.target.tagName)) return;
      event.preventDefault();
      keys.current[key] = true;
    };
    const up = (event: KeyboardEvent) => { const key = map[event.key]; if (key) keys.current[key] = false; };
    const clear = () => { keys.current = emptyKeys(); };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", clear);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); window.removeEventListener("blur", clear); };
  }, []);

  const reset = () => { keys.current = emptyKeys(); setResetToken(value => value + 1); setTelemetry({ speed: 0, steering: 0, position: [0, 0, 1] }); };

  return <section className="vision-panel">
    <div className="vision-toolbar">
      <div className="vision-heading"><span className="vision-icon"><Eye size={18}/></span><div><strong>3D VISION LAB</strong><small>GPTCAR 1 · VIRTUAL SENSOR FEED</small></div></div>
      <div className="vision-live"><i/> SIMULATION LIVE <button className="cmd-launch" onClick={() => setCmdOpen(value => !value)}>⌘ CMD</button></div>
    </div>
    <div className="vision-stage">
      <Canvas shadows camera={{ position: [0, 5.2, 10], fov: 52 }} dpr={[1, 1.5]}>
        <Scene mode={mode} keys={keys} onTelemetry={handleTelemetry} resetToken={resetToken}/>
      </Canvas>
      <div className="vision-overlay vision-top-left"><span>CAM-01 / {mode.toUpperCase()}</span><b>RENDER LIVE</b></div>
      {showDetections && <div className="vision-overlay vision-detections">
        <div><i className="det-car"/> VEHICLE <b>02</b></div><div><i className="det-light"/> TRAFFIC LIGHT <b>01</b></div><div><i className="det-road"/> ROAD / LANES <b>03</b></div>
      </div>}
      <div className="vision-overlay vision-bottom-left">X: {telemetry.position[0]} · Y: 0.0 · Z: {telemetry.position[2]}<span>WORLD COORDINATES</span></div>
      <div className="vision-speed"><Gauge size={17}/><strong>{telemetry.speed}</strong><span>KM/H</span></div>
      {cmdOpen && <div className="cmd-console"><div className="cmd-head"><b>DRIVEGPT SYSTEM CONSOLE</b><button onClick={() => setCmdOpen(false)}>CLOSE ×</button></div><pre>{`DRIVEGPT // SIMULATION DIAGNOSTICS\nSTATUS       : RUNNING (LOCAL)\nVEHICLE      : GPTCAR 1\nSPEED        : ${telemetry.speed} km/h\nSTEERING     : ${telemetry.steering}%\nWORLD X      : ${telemetry.position[0]}\nWORLD Y      : 0.0\nWORLD Z      : ${telemetry.position[2]}\nCAMERA       : ${mode.toUpperCase()}\nVISION FEED  : VIRTUAL SCENE\nAI BRAIN     : ADAPTIVE PROTOTYPE / NOT TRAINED\nSAFETY       : SIMULATION ONLY\nNETWORK      : NOT CONNECTED\nSTORAGE      : SESSION ONLY\n\n> Observer learns telemetry patterns only; it does not drive the car.`}</pre></div>}
    </div>
    <div className="drive-controls">
      <div className="drive-control-title"><Keyboard size={14}/> DRIVE CONTROLS <span>WASD / ARROWS · SPACE TO BRAKE</span></div>
      <div className="drive-control-hint"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd><span>or arrow keys to drive</span><kbd>SPACE</kbd><span>brake</span></div>
    </div>
    <div className="vision-controls">
      <div className="camera-modes">{modes.map(item => <button key={item.id} className={mode === item.id ? "selected" : ""} onClick={() => setMode(item.id)}><Camera size={13}/>{item.label}</button>)}</div>
      <button className="detection-toggle" onClick={() => setShowDetections(value => !value)}><Eye size={14}/>{showDetections ? "Hide overlay" : "Show overlay"}</button>
      <button className="reset-view" onClick={reset} aria-label="Reset vehicle and camera"><RotateCcw size={14}/></button>
    </div>
    <p className="vision-note">PLAYABLE SIMULATION · Vehicle movement and telemetry are local approximations, not real vehicle physics. Vision labels are illustrative, not AI detections.</p>
  </section>;
}
