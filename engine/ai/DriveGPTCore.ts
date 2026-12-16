export type DriveAction = { throttle: number; brake: number; steering: number };
export type BrainSnapshot = { samples: number; score: number; smoothness: number; lastReward: number; mode: "ADAPTIVE OBSERVER" };
/**
 * Small online-learning prototype for the virtual simulator.
 * It learns a smoothed driving profile from observed telemetry only.
 * It does not control the vehicle and is not a trained autonomous-driving model.
 */
export class DriveGPTLearner {
  private samples = 0;
  private score = 50;
  private previousSteering = 0;
  private smoothness = 100;
  private lastReward = 0;

  observe(speedKmh: number, steeringPercent: number): BrainSnapshot {
    const steering = Math.max(-100, Math.min(100, steeringPercent));
    const steeringChange = Math.abs(steering - this.previousSteering);
    const speedPenalty = speedKmh > 90 ? Math.min(20, (speedKmh - 90) * 0.25) : 0;
    const reward = Math.max(-1, Math.min(1, 0.65 - steeringChange / 90 - speedPenalty / 30));
    this.samples += 1;
    this.lastReward = reward;
    this.score = Math.max(0, Math.min(100, this.score * 0.94 + (50 + reward * 50) * 0.06));
    this.smoothness = Math.max(0, Math.min(100, this.smoothness * 0.9 + (100 - steeringChange) * 0.1));
    this.previousSteering = steering;
    return this.snapshot();
  }

  snapshot(): BrainSnapshot {
    return { samples: this.samples, score: Math.round(this.score), smoothness: Math.round(this.smoothness), lastReward: Number(this.lastReward.toFixed(2)), mode: "ADAPTIVE OBSERVER" };
  }
}

export function getSafeIdleAction(): DriveAction { return { throttle: 0, brake: 1, steering: 0 }; }
