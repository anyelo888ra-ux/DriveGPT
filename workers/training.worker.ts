/// <reference lib="webworker" />
export {};
type TrainingCommand = { type: "PING" };
self.onmessage = (event: MessageEvent<TrainingCommand>) => {
  if (event.data.type === "PING") self.postMessage({ type: "PONG", mode: "training-not-implemented" });
};