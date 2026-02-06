"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

const productLinks = [
  { label: "Features", href: "#features" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Demo", href: "#demo" },
  { label: "Integration", href: "#integration" },
];

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {isHome && (
          <div className="grid gap-12 py-20 md:grid-cols-4">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="mb-5 flex items-center gap-3">
                <Image
                  src="/StayBookVoice.png"
                  alt="StayBook Voice"
                  width={32}
                  height={32}
                  priority
                  className="h-7 w-auto object-contain"
                />
                <span className="font-serif text-xl font-bold text-foreground">
                  StayBook<span className="text-primary">Voice</span>
                </span>
              </div>
              <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
                AI-powered voice assistant built for modern hotels in India.
                Never miss a booking call again. Available 24/7 in Hindi and English.
              </p>
            </div>

            {/* Product links */}
            <div>
              <h3 className="mb-5 text-sm font-bold uppercase tracking-widest text-foreground">
                Product
              </h3>
              <ul className="flex flex-col gap-3">
                {productLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-base text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company links */}
            <div>
              <h3 className="mb-5 text-sm font-bold uppercase tracking-widest text-foreground">
                Company
              </h3>
              <ul className="flex flex-col gap-3">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-base text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-border py-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            {"2025 StayBookVoice. All rights reserved."}
          </p>
          <p className="text-sm text-muted-foreground">
            Built with care in New Delhi, India.
          </p>
        </div>
      </div>
    </footer>
  );
}
