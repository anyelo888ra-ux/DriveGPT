import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://drivegpt.vercel.app";
const description = "DriveGPT is an open-world 3D autonomous driving simulator featuring GPTCar 1, DriveOS, a hybrid AI brain, virtual cameras and robotaxi experiments.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "DriveGPT — Teaching AI to Drive",
    template: "%s | DriveGPT"
  },
  description,
  applicationName: "DriveGPT",
  keywords: [
    "DriveGPT", "GPTCar 1", "autonomous driving simulator",
    "3D driving simulator", "AI driving", "DriveOS",
    "neural network simulation", "robotaxi simulator",
    "open world simulator", "virtual autonomous vehicle"
  ],
  authors: [{ name: "DriveGPT Project" }],
  creator: "DriveGPT",
  publisher: "DriveGPT",
  category: "technology",
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg"
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "DriveGPT",
    title: "DriveGPT — Teaching AI to Drive",
    description,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "DriveGPT — Teaching AI to Drive" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "DriveGPT — Teaching AI to Drive",
    description,
    images: ["/twitter-image"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 }
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}