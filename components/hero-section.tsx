import { CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[90vh] items-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-cleaning.jpg"
          alt="Professionelle Gebäudereinigung"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(207,45%,12%)]/90 via-[hsl(207,45%,12%)]/70 to-[hsl(207,45%,12%)]/40" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-32">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[hsl(0,0%,100%)]/20 bg-[hsl(0,0%,100%)]/10 px-4 py-2 text-sm text-[hsl(0,0%,100%)]">
            <span className="h-2 w-2 rounded-full bg-[hsl(93,45%,50%)]" />
            Zertifiziert nach DIN-Normen
          </div>

          <h1 className="mb-6 text-balance text-4xl font-bold leading-tight tracking-tight text-[hsl(0,0%,100%)] md:text-5xl lg:text-6xl">
            Professionelle Reinigung
            <span className="text-[hsl(93,45%,55%)]"> & </span>
            Entrümpelung
          </h1>

          <p className="mb-8 max-w-lg text-lg leading-relaxed text-[hsl(0,0%,100%)]/80">
            RFR Objektservice steht für Qualität, Zuverlässigkeit und Gründlichkeit.
            Wir bieten professionelle Gebäudereinigung, Entrümpelung und
            Haushaltsauflösung - alles aus einer Hand.
          </p>

          <div className="mb-10 flex flex-col gap-3">
            {[
              "Kostenlose & unverbindliche Beratung",
              "Zertifiziert nach DIN 77400 & DIN EN ISO 9001",
              "Faire Festpreise ohne versteckte Kosten",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 text-[hsl(0,0%,100%)]/90">
                <CheckCircle className="h-5 w-5 flex-shrink-0 text-[hsl(93,45%,55%)]" />
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-[hsl(93,45%,50%)] text-[hsl(0,0%,100%)] hover:bg-[hsl(93,45%,42%)]"
            >
              <a href="#kontakt" className="flex items-center gap-2">
                Jetzt kostenlos anfragen
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-[hsl(0,0%,100%)]/30 bg-transparent text-[hsl(0,0%,100%)] hover:bg-[hsl(0,0%,100%)]/10 hover:text-[hsl(0,0%,100%)]"
            >
              <a href="tel:+4915XXXXXXXX">+49 (0) 123 456 789</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
