import type React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import LightRays from "@/components/LightRays";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import "./globals.css";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "StayBookVoice.com - Hotel Guest Voice Assistant",
  description:
    "Bilingual AI voice assistant for hotel guests. Book rooms, ask questions, and request services in Hindi or English.",
  generator: "SB.app",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased">
        {/* Background */}
        <div className="absolute inset-0 z-[-1] min-h-screen">
          <LightRays
            raysOrigin="top-center"
            raysSpeed={1.4}
            lightSpread={1.4}
            rayLength={2.2}
            followMouse
            mouseInfluence={0.25}
            distortion={0.01}
          />
        </div>

        {/* GLOBAL NAVBAR */}
        <Navbar />

        {/* PAGE CONTENT */}
        <main className="min-h-screen">{children}</main>

        {/* GLOBAL FOOTER */}
        <Footer />

        {/* TOASTIFY (GLOBAL) */}
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          draggable
          theme="dark"
        />

        <Analytics />
      </body>
    </html>
  );
}
