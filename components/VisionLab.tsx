"use client";

import { useMemo, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { Camera, CarFront, Eye, RotateCcw } from "lucide-react";

type CameraMode = "chase" | "front" | "top" | "left";

function RoadMarkings() {
  return <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, 0]} receiveShadow>
      <planeGeometry args={[18, 90]} />
      <meshStandardMaterial color="#17252d" roughness={0.95} />
    </mesh>
    {Array.from({ length: 18 }, (_, i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.045, -42 + i * 5]}>
      <planeGeometry args={[0.13, 2.2]} />
      <meshBasicMaterial color="#d2e5df" />
    </mesh>)}
    {[-5.3, 5.3].map(x => <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, -0.04, 0]}>
      <planeGeometry args={[0.12, 90]} />
      <meshBasicMaterial color="#31d8bd" />
    </mesh>)}
  </group>;
}

function Building({ position, size, tint }: { position: [number, number, number]; size: [number, number, number]; tint: string }) {
  return <group position={position}>
    <mesh position={[0, size[1] / 2, 0]} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={tint} roughness={0.82} />
    </mesh>
    {Array.from({ length: Math.max(2, Math.floor(size[1] / 1.5)) }, (_, row) =>
      Array.from({ length: 2 }, (_, col) => <mesh key={row + "-" + col} position={[(col ? 1 : -1) * size[0] * 0.23, 0.7 + row * 1.35, size[2] / 2 + 0.012]}>
        <planeGeometry args={[0.48, 0.62]} />
        <meshBasicMaterial color={row % 2 ? "#315c67" : "#4c8b8c"} />
      </mesh>
    )}
  </group>;
}

function Vehicle({ position, color, player = false }: { position: [number, number, number]; color: string; player?: boolean }) {
  return <group position={position}>
    <mesh position={[0, 0.48, 0]} castShadow>
      <boxGeometry args={[player ? 1.8 : 1.55, 0.65, player ? 3.5 : 3]} />
      <meshStandardMaterial color={color} metalness={0.35} roughness={0.38} />
    </mesh>
    <mesh position={[0, 0.98, -0.25]} castShadow>
      <boxGeometry args={[1.35, 0.55, 1.65]} />
      <meshStandardMaterial color="#16323d" metalness={0.25} roughness={0.25} />
    </mesh>
    {[-0.48, 0.48].map(x => [-1, 1].map(z => <mesh key={x + ":" + z} position={[x, 0.28, z * 1.05]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.27, 0.27, 0.16, 16]} />
      <meshStandardMaterial color="#080d11" />
    </mesh>))}
    {player && <mesh position={[0, 1.55, 0]}><boxGeometry args={[0.09, 0.09, 0.09]} /><meshBasicMaterial color="#31e0c0" /></mesh>}
  </group>;
}

function Scene({ mode }: { mode: CameraMode }) {
  const { camera } = useThree();
  const target = useMemo(() => new THREE.Vector3(0, 0.5, -5), []);
  useFrame((_, delta) => {
    const destinations: Record<CameraMode, [number, number, number]> = {
      chase: [0, 5.2, 10],
      front: [0, 2.8, -9],
      top: [0, 19, 3],
      left: [-11, 5.2, 1]
    };
    const next = new THREE.Vector3(...destinations[mode]);
    camera.position.lerp(next, 1 - Math.exp(-delta * 3));
    camera.lookAt(target);
  });

  return <>
    <color attach="background" args={["#08131b"]} />
    <fog attach="fog" args={["#08131b", 28, 82]} />
    <ambientLight intensity={1.3} />
    <directionalLight position={[8, 15, 8]} intensity={2.1} castShadow />
    <RoadMarkings />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 0]} receiveShadow>
      <planeGeometry args={[100, 100]} />
      <meshStandardMaterial color="#101d23" />
    </mesh>
    {Array.from({ length: 8 }, (_, i) => <Building key={"l" + i} position={[-10 - (i % 2) * 2, 0, -30 + i * 9]} size={[5, 5 + (i % 3) * 2, 6]} tint={i % 2 ? "#1b3039" : "#203b43"} />)}
    {Array.from({ length: 8 }, (_, i) => <Building key={"r" + i} position={[10 + (i % 2) * 2, 0, -30 + i * 9]} size={[5, 7 + (i % 3) * 2, 6]} tint={i % 2 ? "#1b3039" : "#203b43"} />)}
    <Vehicle position={[0, 0, 1]} color="#21cdb4" player />
    <Vehicle position={[2.1, 0, -15]} color="#e3a64b" />
    <Vehicle position={[-2.2, 0, -27]} color="#5a9fe8" />
    <group position={[4.7, 0, -8]}>
      <mesh position={[0, 2.4, 0]}><boxGeometry args={[0.16, 4.8, 0.16]} /><meshStandardMaterial color="#647781" /></mesh>
      <mesh position={[0, 4.7, 0]}><boxGeometry args={[0.7, 1.35, 0.5]} /><meshStandardMaterial color="#202c32" /></mesh>
      {[0.35, 0, -0.35].map((y, i) => <mesh key={y} position={[0, 4.7 + y, 0.27]}><circleGeometry args={[0.12, 16]} /><meshBasicMaterial color={i === 0 ? "#e85d5d" : i === 1 ? "#d6b84c" : "#31e0a1"} /></mesh>)}
    </group>
    <OrbitControls enablePan={false} minDistance={4} maxDistance={30} maxPolarAngle={Math.PI / 2.05} />
  </>;
}

const modes: { id: CameraMode; label: string }[] = [
  { id: "chase", label: "CHASE" },
  { id: "front", label: "FRONT" },
  { id: "top", label: "TOP" },
  { id: "left", label: "LEFT" }
];

export default function VisionLab() {
  const [mode, setMode] = useState<CameraMode>("chase");
  const [showDetections, setShowDetections] = useState(true);
  return <section className="vision-panel">
    <div className="vision-toolbar">
      <div className="vision-heading"><span className="vision-icon"><Eye size={18}/></span><div><strong>3D VISION LAB</strong><small>GPTCAR 1 · VIRTUAL SENSOR FEED</small></div></div>
      <div className="vision-live"><i/> SIMULATION LIVE</div>
    </div>
    <div className="vision-stage">
      <Canvas shadows camera={{ position: [0, 5.2, 10], fov: 52 }} dpr={[1, 1.5]}>
        <Scene mode={mode}/>
      </Canvas>
      <div className="vision-overlay vision-top-left"><span>CAM-01 / {mode.toUpperCase()}</span><b>60 FPS TARGET</b></div>
      {showDetections && <div className="vision-overlay vision-detections">
        <div><i className="det-car"/> VEHICLE <b>02</b></div>
        <div><i className="det-light"/> TRAFFIC LIGHT <b>01</b></div>
        <div><i className="det-road"/> ROAD / LANES <b>03</b></div>
      </div>}
      <div className="vision-overlay vision-bottom-left">X: 0.0 · Y: 0.0 · Z: 0.0 <span>WORLD COORDINATES</span></div>
    </div>
    <div className="vision-controls">
      <div className="camera-modes">{modes.map(item => <button key={item.id} className={mode === item.id ? "selected" : ""} onClick={() => setMode(item.id)}><Camera size={13}/>{item.label}</button>)}</div>
      <button className="detection-toggle" onClick={() => setShowDetections(value => !value)}><Eye size={14}/>{showDetections ? "Hide overlay" : "Show overlay"}</button>
      <button className="reset-view" onClick={() => setMode("chase")} aria-label="Reset camera"><RotateCcw size={14}/></button>
    </div>
    <p className="vision-note">DEMO MODE · detections are simulated from known scene objects; no trained computer-vision model is connected yet.</p>
  </section>;
}
