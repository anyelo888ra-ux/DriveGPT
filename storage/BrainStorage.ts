import { openDriveGPTDatabase } from "./IndexedDB";
export async function saveBrainRecord(key: string, value: unknown): Promise<void> {
  const db = await openDriveGPTDatabase();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction("brain", "readwrite");
    tx.objectStore("brain").put(value, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}
export async function loadBrainRecord<T>(key: string): Promise<T | undefined> {
  const db = await openDriveGPTDatabase();
  const value = await new Promise<T | undefined>((resolve, reject) => {
    const request = db.transaction("brain", "readonly").objectStore("brain").get(key);
    request.onsuccess = () => resolve(request.result as T | undefined);
    request.onerror = () => reject(request.error);
  });
  db.close();
  return value;
}