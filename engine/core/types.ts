export type Vector3 = { x: number; y: number; z: number };
export type SimulationStatus = "stopped" | "starting" | "running" | "paused";
export type SafetyDecision = { allowed: boolean; reason?: string };