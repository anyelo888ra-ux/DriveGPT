const apps = ["Brain", "Cameras", "Navigation", "Vehicle", "Robotaxi", "Settings"];
export default function DriveOSPanel() {
  return <section aria-label="DriveOS"><h2>DriveOS</h2><p>Vehicle interface preview</p><ul>{apps.map(app => <li key={app}>{app} — planned</li>)}</ul></section>;
}