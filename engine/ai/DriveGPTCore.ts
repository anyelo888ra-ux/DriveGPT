export type DriveAction = { throttle: number; brake: number; steering: number };
/** Placeholder only. No trained model or autonomous driving logic is active yet. */
export function getSafeIdleAction(): DriveAction { return { throttle: 0, brake: 1, steering: 0 }; }