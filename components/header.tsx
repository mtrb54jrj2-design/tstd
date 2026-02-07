"use client";

import { useState } from "react";
import { Phone, Mail, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Startseite", href: "#hero" },
    { label: "Leistungen", href: "#leistungen" },
    { label: "Über uns", href: "#ueber-uns" },
    { label: "Referenzen", href: "#referenzen" },
    { label: "Kontakt", href: "#kontakt" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-card/95 backdrop-blur-md">
      {/* Top bar */}
      <div className="hidden border-b border-border/50 bg-[hsl(197,70%,34%)] text-[hsl(0,0%,100%)] md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-sm">
          <div className="flex items-center gap-6">
            <a
              href="tel:+4915XXXXXXXX"
              className="flex items-center gap-2 transition-opacity hover:opacity-80"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>+49 (0) 123 456 789</span>
            </a>
            <a
              href="mailto:info@rfr-objektservice.de"
              className="flex items-center gap-2 transition-opacity hover:opacity-80"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>info@rfr-objektservice.de</span>
            </a>
          </div>
          <span className="text-xs opacity-80">
            Mo - Fr: 07:00 - 18:00 Uhr | Sa: nach Vereinbarung
          </span>
        </div>
      </div>

      {/* Main nav */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#hero" className="flex items-center gap-3">
          <img
            src="/images/img-0332-202.png"
            alt="RFR Objektservice Logo"
            className="h-12 w-auto"
          />
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-[hsl(197,70%,34%)]"
            >
              {link.label}
            </a>
          ))}
          <Button
            asChild
            className="bg-[hsl(197,70%,34%)] text-[hsl(0,0%,100%)] hover:bg-[hsl(197,70%,28%)]"
          >
            <a href="#kontakt">Kostenlos anfragen</a>
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="text-foreground lg:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Menü schließen" : "Menü öffnen"}
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border/50 bg-card lg:hidden">
          <div className="flex flex-col gap-1 px-6 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-4 py-3 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-[hsl(197,70%,34%)]"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 border-t border-border/50 pt-4">
              <a
                href="tel:+4915XXXXXXXX"
                className="flex items-center gap-2 px-4 py-2 text-sm text-foreground/70"
              >
                <Phone className="h-4 w-4" />
                +49 (0) 123 456 789
              </a>
              <a
                href="mailto:info@rfr-objektservice.de"
                className="flex items-center gap-2 px-4 py-2 text-sm text-foreground/70"
              >
                <Mail className="h-4 w-4" />
                info@rfr-objektservice.de
              </a>
            </div>
            <Button
              asChild
              className="mt-3 bg-[hsl(197,70%,34%)] text-[hsl(0,0%,100%)] hover:bg-[hsl(197,70%,28%)]"
            >
              <a href="#kontakt" onClick={() => setMobileMenuOpen(false)}>
                Kostenlos anfragen
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
