import { Award, Users, Clock, ThumbsUp } from "lucide-react";

const stats = [
  { icon: Award, value: "DIN", label: "Zertifiziert nach DIN-Normen" },
  { icon: Users, value: "500+", label: "Zufriedene Kunden" },
  { icon: Clock, value: "24h", label: "Schnelle Reaktionszeit" },
  { icon: ThumbsUp, value: "100%", label: "Kundenzufriedenheit" },
];

const standards = [
  {
    title: "DIN 77400",
    description:
      "Reinigungsdienstleistungen - Anforderungen an die Gebäudereinigung",
  },
  {
    title: "DIN EN ISO 9001",
    description: "Qualitätsmanagementsystem für höchste Servicequalität",
  },
  {
    title: "DIN EN ISO 14001",
    description: "Umweltmanagement - Verantwortungsvoller Umgang mit Ressourcen",
  },
  {
    title: "Fachbetrieb",
    description:
      "Zugelassener Fachbetrieb mit geschultem und erfahrenem Personal",
  },
];

export function AboutSection() {
  return (
    <section id="ueber-uns" className="bg-card py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left */}
          <div>
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-[hsl(197,70%,34%)]">
              Über uns
            </span>
            <h2 className="mb-6 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Qualität und Zuverlässigkeit seit Jahren
            </h2>
            <p className="mb-6 leading-relaxed text-muted-foreground">
              RFR Objektservice ist Ihr kompetenter Partner für professionelle
              Gebäudereinigung, Entrümpelung und Haushaltsauflösung. Mit unserem
              engagierten Team und modernster Ausstattung garantieren wir Ihnen
              erstklassige Ergebnisse.
            </p>
            <p className="mb-8 leading-relaxed text-muted-foreground">
              Wir arbeiten streng nach DIN-Normen und legen höchsten Wert auf
              Sorgfalt, Pünktlichkeit und Kundenzufriedenheit. Jeder Auftrag wird
              individuell geplant und professionell durchgeführt.
            </p>

            {/* Standards grid */}
            <div className="grid gap-4 sm:grid-cols-2">
              {standards.map((standard) => (
                <div
                  key={standard.title}
                  className="rounded-lg border border-border bg-background p-4"
                >
                  <h4 className="mb-1 text-sm font-bold text-[hsl(197,70%,34%)]">
                    {standard.title}
                  </h4>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {standard.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center rounded-2xl border border-border bg-background p-8 text-center shadow-sm"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[hsl(197,70%,34%)]/10 text-[hsl(197,70%,34%)]">
                  <stat.icon className="h-7 w-7" />
                </div>
                <span className="mb-2 text-3xl font-bold text-foreground">
                  {stat.value}
                </span>
                <span className="text-sm text-muted-foreground">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
