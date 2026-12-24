"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { ChromiumWordmark } from "@/components/ui/ChromiumWordmark";
import { MetallicButton, MetallicLink } from "@/components/ui/button-metallic";

const NAV_LINKS = [
  { label: "Overview", href: "/" },
  { label: "Selected Work", href: "/#chapter-04" },
  { label: "Credentials", href: "/#chapter-07" },
  { label: "Profile", href: "/profile" },
  { label: "Contact", href: "/contact" },
];

export function ChromiumNav() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const menuOpen = openForPath === pathname;

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-gunmetal/60 bg-obsidian/94">
      <div className="chromium-shell flex h-16 items-center justify-between">
        <ChromiumWordmark size="nav" />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : item.href === "/#chapter-04"
                  ? pathname.startsWith("/work")
                  : item.href.startsWith("/#")
                    ? false
                    : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-mono text-[11px] tracking-[0.18em] uppercase transition-colors ${
                  isActive
                    ? "text-platinum"
                    : "text-titanium hover:text-platinum"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <MetallicLink
            href="/contact"
            size="sm"
            className="font-mono text-[11px] tracking-[0.16em] uppercase"
          >
            Get in Touch
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </MetallicLink>
        </nav>

        <MetallicButton
          size="icon"
          className="md:hidden"
          onClick={() => setOpenForPath(menuOpen ? null : pathname)}
          aria-expanded={menuOpen}
          aria-controls="portfolio-mobile-menu"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </MetallicButton>
      </div>

      {menuOpen && (
        <div
          id="portfolio-mobile-menu"
          className="border-t border-gunmetal/70 bg-black-glass px-6 py-6 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpenForPath(null)}
                className="border-b border-gunmetal/40 pb-2 font-mono text-xs tracking-[0.2em] text-silver uppercase hover:text-platinum"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
