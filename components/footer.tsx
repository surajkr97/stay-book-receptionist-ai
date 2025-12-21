import { Mic } from "lucide-react"

const links = {
  product: ["Features", "How it Works", "Demo", "Pricing"],
  integration: ["Staybook", "API Docs", "Developer Guide"],
  company: ["About", "Contact", "WhatsApp", "Support"],
}

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4 mb-8">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Mic className="h-4 w-4 text-primary-foreground" />
              </div>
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
                    href="#"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Integration</h3>
            <ul className="space-y-2">
              {links.integration.map((link) => (
                <li key={link}>
                  <a
                    href="#"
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
                    href="#"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 StayBookVoice. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
