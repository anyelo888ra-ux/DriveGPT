import { openDriveGPTDatabase } from "./IndexedDB";
export async function saveStatistic(key: string, value: unknown): Promise<void> {
  const db = await openDriveGPTDatabase();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction("statistics", "readwrite");
    tx.objectStore("statistics").put(value, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}