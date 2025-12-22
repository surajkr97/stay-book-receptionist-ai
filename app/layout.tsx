import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import LightRays from "@/components/LightRays";
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "YourVoice.ai - Hotel Guest Voice Assistant",
  description:
    "Bilingual AI voice assistant for hotel guests. Book rooms, ask questions, and request services in Hindi or English.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans antialiased`}>
        <div className="absolute inset-0 top-0 z-[-1] min-h-screen">
          <LightRays
            raysOrigin="top-center"
            raysColor=""
            raysSpeed={1.4}
            lightSpread={1.4}
            rayLength={2.2}
            followMouse={true}
            mouseInfluence={0.25}
            noiseAmount={0.0}
            distortion={0.01}
          />
        </div>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
