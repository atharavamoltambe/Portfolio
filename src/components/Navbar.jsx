import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { siteConfig } from "../data/siteConfig";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#1B3760] bg-[#06101F]/92 backdrop-blur-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-[#7DA8FF] focus:px-3 focus:py-1.5 focus:text-sm focus:font-medium focus:text-[#06101F]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="font-editorial text-xl font-medium tracking-tight text-[#EAF0FA] transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7DA8FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#06101F]"
        >
          {siteConfig.name}
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#9BAEC9] transition-colors duration-150 hover:text-[#EAF0FA] focus:outline-none focus-visible:text-[#7DA8FF]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded border border-[#1B3760] bg-[#0A1930] p-2 text-[#EAF0FA] transition-colors hover:border-[#7DA8FF]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7DA8FF] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[#1B3760] bg-[#0A1930] px-6 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-3">
            {siteConfig.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-1 text-sm text-[#9BAEC9] transition-colors hover:text-[#EAF0FA]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
