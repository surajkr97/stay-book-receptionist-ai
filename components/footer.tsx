"use client";

import { Mic } from "lucide-react";
import { usePathname } from "next/navigation";
import Image from "next/image";

const links = {
  product: ["Features", "How it Works", "Demo"],
  company: ["About", "Contact"],
};

export function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4">
        {/* SHOW ONLY ON HOMEPAGE */}
        {isHome && (
          <div className="grid gap-8 md:grid-cols-3 py-12">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Image
                  src="/StayBookVoice.png"
                  alt="StayBook Voice"
                  width={140}
                  height={40}
                  priority
                  className="h-8 w-auto object-contain"
                />
                <span className="text-xl font-bold">
                  StayBook
                  <span className="text-primary">Voice</span>
                </span>
              </div>
              <p className="mb-4 text-sm text-muted-foreground">
                Voice-first hospitality
              </p>
              <p className="text-xs text-muted-foreground">
                Built for modern hotels
              </p>
            </div>

            <div>
              <h3 className="mb-4 font-semibold">Product</h3>
              <ul className="space-y-2">
                {links.product.map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-semibold">Company</h3>
              <ul className="space-y-2">
                {links.company.map((link) => (
                  <li key={link}>
                    <a
                      href={link === "About" ? "/about" : "/contact"}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* ALWAYS SHOWN */}
        <div className="border-t py-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 StayBookVoice. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
