export type VehicleTelemetry = { speedKmh: number; batteryPercent: number; steering: number; };
export function VehicleHUD({ telemetry }: { telemetry: VehicleTelemetry }) {
  return <section aria-label="Vehicle telemetry"><strong>GPTCar 1</strong><p>Speed: {telemetry.speedKmh} km/h</p><p>Battery: {telemetry.batteryPercent}%</p><p>Steering: {telemetry.steering}</p></section>;
}