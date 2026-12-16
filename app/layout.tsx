import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DriveGPT — Autonomous Driving Lab",
  description: "A virtual open-world autonomous driving research simulator featuring GPTCar 1 and DriveOS."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}