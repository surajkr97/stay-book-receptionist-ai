"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

const productLinks = [
  { label: "Features", href: "#features" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Demo", href: "#demo" },
];

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <footer className="border-t border-border/40">
      <div className="mx-auto max-w-6xl px-6">
        {isHome && (
          <div className="grid gap-10 py-16 md:grid-cols-3">
            {/* Brand */}
            <div>
              <div className="mb-4 flex items-center gap-2.5">
                <Image
                  src="/StayBookVoice.png"
                  alt="StayBook Voice"
                  width={28}
                  height={28}
                  priority
                  className="h-6 w-auto object-contain"
                />
                <span className="text-base font-semibold text-foreground">
                  StayBook<span className="text-primary">Voice</span>
                </span>
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                AI-powered voice assistant built for modern hotels in India.
                Never miss a booking call again.
              </p>
            </div>

            {/* Product links */}
            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Product
              </h3>
              <ul className="flex flex-col gap-2.5">
                {productLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company links */}
            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Company
              </h3>
              <ul className="flex flex-col gap-2.5">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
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
        <div className="border-t border-border/40 py-6 text-center">
          <p className="text-xs text-muted-foreground">
            {"2025 StayBookVoice. All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  );
}
