import {
  Sparkles,
  Trash2,
  Home,
  Building2,
  Paintbrush,
  ShieldCheck,
} from "lucide-react";

const services = [
  {
    icon: Sparkles,
    title: "Gebäudereinigung",
    description:
      "Professionelle Unterhalts-, Grund- und Sonderreinigung für Büros, Praxen, Treppenhäuser und Gewerbeimmobilien nach DIN 77400.",
    features: [
      "Unterhaltsreinigung",
      "Grundreinigung",
      "Glasreinigung",
      "Treppenhausreinigung",
    ],
    image: "/images/service-cleaning.jpg",
  },
  {
    icon: Trash2,
    title: "Entrümpelung",
    description:
      "Schnelle und fachgerechte Entrümpelung von Wohnungen, Häusern, Kellern und Dachböden. Umweltgerechte Entsorgung inklusive.",
    features: [
      "Wohnungsentrümpelung",
      "Kellerentrümpelung",
      "Dachbodenräumung",
      "Gewerbliche Räumung",
    ],
    image: "/images/service-clearance.jpg",
  },
  {
    icon: Home,
    title: "Haushaltsauflösung",
    description:
      "Sensible und respektvolle Haushaltsauflösung. Wir übernehmen alles von der Planung bis zur besenreinen Übergabe.",
    features: [
      "Komplettauflösung",
      "Wertanrechnung",
      "Besenreine Übergabe",
      "Renovierung auf Wunsch",
    ],
    image: "/images/service-dissolution.jpg",
  },
];

const additionalServices = [
  {
    icon: Building2,
    title: "Büroreinigung",
    description:
      "Regelmäßige professionelle Reinigung Ihrer Büro- und Geschäftsräume.",
  },
  {
    icon: Paintbrush,
    title: "Baureinigung",
    description:
      "Gründliche Reinigung nach Bau- oder Renovierungsarbeiten für bezugsfertige Räume.",
  },
  {
    icon: ShieldCheck,
    title: "Sonderreinigung",
    description:
      "Spezialreinigungen wie Teppich-, Polster- und Fassadenreinigung nach Bedarf.",
  },
];

export function ServicesSection() {
  return (
    <section id="leistungen" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="mb-16 text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-[hsl(197,70%,34%)]">
            Unsere Leistungen
          </span>
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Professioneller Service für Ihr Objekt
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground leading-relaxed">
            Von der regelmäßigen Gebäudereinigung bis zur kompletten
            Haushaltsauflösung - wir bieten Ihnen ein umfassendes
            Leistungsspektrum aus einer Hand.
          </p>
        </div>

        {/* Main services */}
        <div className="mb-20 grid gap-8 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[hsl(207,45%,12%)]/50 to-transparent" />
                <div className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[hsl(197,70%,34%)] text-[hsl(0,0%,100%)]">
                  <service.icon className="h-6 w-6" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="mb-3 text-xl font-bold text-foreground">
                  {service.title}
                </h3>
                <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <ul className="flex flex-col gap-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-foreground/80"
                    >
                      <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[hsl(93,45%,50%)]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Additional services */}
        <div className="grid gap-6 md:grid-cols-3">
          {additionalServices.map((service) => (
            <div
              key={service.title}
              className="flex items-start gap-4 rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
            >
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-[hsl(197,70%,34%)]/10 text-[hsl(197,70%,34%)]">
                <service.icon className="h-5 w-5" />
              </div>
              <div>
                <h4 className="mb-1 font-semibold text-foreground">
                  {service.title}
                </h4>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
