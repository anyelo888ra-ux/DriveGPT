/** Logical records kept in the browser's DriveGPT IndexedDB database. */
export const DRIVEGPT_STORAGE_SCHEMA = {
  brain: ["current-model", "best-model", "generations"],
  training: ["continuous-progress", "evolution-history"],
  vehicle: ["gptcar1-settings"],
  statistics: ["driving-records", "robotaxi-trips"]
} as const;

export type DriveGPTStore = keyof typeof DRIVEGPT_STORAGE_SCHEMA;
export type DriveGPTRecordKey = (typeof DRIVEGPT_STORAGE_SCHEMA)[DriveGPTStore][number];