/// <reference lib="webworker" />
export {};
type SimulationCommand = { type: "PING" };
self.onmessage = (event: MessageEvent<SimulationCommand>) => {
  if (event.data.type === "PING") self.postMessage({ type: "PONG", mode: "placeholder" });
};