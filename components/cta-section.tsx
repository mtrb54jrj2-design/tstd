import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-[hsl(197,70%,34%)] py-20">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[hsl(0,0%,100%)]" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[hsl(93,45%,50%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <h2 className="mb-4 text-balance text-3xl font-bold text-[hsl(0,0%,100%)] md:text-4xl">
          Bereit für ein sauberes Ergebnis?
        </h2>
        <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-[hsl(0,0%,100%)]/80">
          Kontaktieren Sie uns noch heute für eine kostenlose und unverbindliche
          Beratung. Wir erstellen Ihnen gerne ein individuelles Angebot.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="bg-[hsl(93,45%,50%)] text-[hsl(0,0%,100%)] hover:bg-[hsl(93,45%,42%)]"
          >
            <a href="#kontakt" className="flex items-center gap-2">
              Jetzt anfragen
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-[hsl(0,0%,100%)]/30 bg-transparent text-[hsl(0,0%,100%)] hover:bg-[hsl(0,0%,100%)]/10 hover:text-[hsl(0,0%,100%)]"
          >
            <a href="tel:+4915XXXXXXXX" className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              +49 (0) 123 456 789
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
